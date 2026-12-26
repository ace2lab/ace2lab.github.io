# frozen_string_literal: true

require "open3"
require "time"

module Ace2
  # Populates genuine `last_modified_at` timestamps on sitemap-eligible pages from
  # git commit history (including SSOT `_data/` and `_bibliography/` dependencies),
  # so `jekyll-sitemap` emits accurate `<lastmod>` entries to guide Google recrawls.
  class SitemapLastmodGenerator < Jekyll::Generator
    safe true
    priority :low

    PAGE_DEPENDENCIES = {
      "_pages/about.md" => [
        "_pages/about.md",
        "_data/members.yml",
        "_data/awards.yml",
        "_data/press.yml",
        "_bibliography/papers.bib",
      ],
      "_pages/members.md" => [
        "_pages/members.md",
        "_data/members.yml",
        "_data/interns.yml",
      ],
      "_pages/publications.md" => [
        "_pages/publications.md",
        "_bibliography/papers.bib",
        "_data/journals.yml",
        "_data/domestic.yml",
        "_data/patents.yml",
        "_data/talks.yml",
        "_data/covers.yml",
      ],
      "_pages/news.md" => [
        "_pages/news.md",
        "_data/awards.yml",
        "_data/press.yml",
      ],
      "_pages/facilities.md" => [
        "_pages/facilities.md",
        "_data/facilities.yml",
      ],
      "_pages/gallery.md" => [
        "_pages/gallery.md",
        "_data/gallery.yml",
      ],
      "_pages/projects.md" => [
        "_pages/projects.md",
      ],
      "_pages/teaching.md" => [
        "_pages/teaching.md",
      ],
      "_pages/chem_frontier.md" => [
        "_pages/chem_frontier.md",
        "_data/awards.yml",
        "_data/cf_fields.yml",
        "_data/cf_universities.yml",
      ],
    }.freeze

    def generate(site)
      source = site.source
      site.pages.each do |page|
        next if page.data["sitemap"] == false
        next if page.data["last_modified_at"]
        next unless page.html?
        next if page.url == "/404.html"

        rel_path = page.relative_path.to_s
        next if rel_path.empty?

        deps = PAGE_DEPENDENCIES.fetch(rel_path, [rel_path]).select do |p|
          File.exist?(File.join(source, p))
        end
        next if deps.empty?

        ts = git_latest_timestamp(source, deps) || fs_latest_mtime(source, deps)
        page.data["last_modified_at"] = ts if ts
      end
    end

    private

    def git_latest_timestamp(source, deps)
      out, status = Open3.capture2("git", "-C", source, "log", "-1", "--format=%cI", "--", *deps)
      return nil unless status.success?

      str = out.strip
      return nil if str.empty?

      Time.iso8601(str)
    rescue StandardError
      nil
    end

    def fs_latest_mtime(source, deps)
      deps.map { |p| File.mtime(File.join(source, p)) }.max
    rescue StandardError
      nil
    end
  end
end
