# frozen_string_literal: true

require "bibtex"
require "cgi"

module Ace2
  # Build-time hook that wraps rendered jekyll-scholar publication titles
  # (`<div id="<bib_key>" ...><div class="title">...</div>`) with an external
  # DOI link (`<a class="pub-title-link" href="https://doi.org/..." ...>`)
  # without overriding `_layouts/bib.liquid` from `al_folio_core`.
  module BibTitleDoiLink
    ENTRY_TITLE_RE = /
      (
        <div\b[^>]*\bid=["']([^"']+)["'][^>]*>
        (?:\s|<!--.*?-->)*
        <div\b[^>]*\bclass=["'][^"']*\btitle\b[^"']*["'][^>]*>
      )
      (.*?)
      (<\/div>)
    /mx.freeze

    module_function

    def doi_map_for(site)
      cached = site.instance_variable_get(:@ace2_bib_doi_map)
      return cached if cached

      map = {}
      bib_path = File.join(site.source, "_bibliography", "papers.bib")
      if File.exist?(bib_path)
        bib = BibTeX.open(bib_path)
        bib.entries.each_value do |entry|
          next unless entry.respond_to?(:[])

          key = entry.key.to_s.strip
          next if key.empty?

          raw_doi = (entry["doi"] || entry["DOI"]).to_s.gsub(/[{}]/, "").strip
          doi = raw_doi.sub(%r{\A(?:https?://(?:dx\.)?doi\.org/|doi:\s*)}i, "").strip
          map[key] = doi unless doi.empty?
        end
      end

      site.instance_variable_set(:@ace2_bib_doi_map, map)
      map
    end

    def reset_cache(site)
      site.instance_variable_set(:@ace2_bib_doi_map, nil)
    end

    def transform_output(item)
      html = item.output
      return unless html.is_a?(String)
      return unless html.include?('<div class="publications">') || html.include?('<ol class="bibliography"')

      site = item.site
      return unless site

      doi_map = doi_map_for(site)
      return if doi_map.empty?

      updated = html.gsub(ENTRY_TITLE_RE) do |full_match|
        open_tags = Regexp.last_match(1)
        bib_key = Regexp.last_match(2)
        inner_html = Regexp.last_match(3)
        close_tag = Regexp.last_match(4)

        doi = doi_map[bib_key]
        next full_match unless doi
        next full_match if inner_html.match?(/<a\b/i)

        core = inner_html.strip
        next full_match if core.empty?

        href = "https://doi.org/#{CGI.escapeHTML(doi)}"
        "#{open_tags}<a class=\"pub-title-link\" href=\"#{href}\" target=\"_blank\" rel=\"external nofollow noopener\">#{core}</a>#{close_tag}"
      end

      item.output = updated if updated != html
    end
  end
end

Jekyll::Hooks.register :site, :post_read do |site|
  Ace2::BibTitleDoiLink.reset_cache(site)
end

Jekyll::Hooks.register :pages, :post_render do |page|
  Ace2::BibTitleDoiLink.transform_output(page)
end

Jekyll::Hooks.register :documents, :post_render do |doc|
  Ace2::BibTitleDoiLink.transform_output(doc)
end
