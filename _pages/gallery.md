---
layout: page
title: 갤러리
description: >-
  2026 MRS Fall Meeting 보스턴 출장, 학과 발전기금(장학기금) 전달식, Chem Frontier(켐프론티어) 산업통상부장관상 시상식, 한국화학공학회·한국전기화학회 학술대회, 석사 디펜스 등 2021-2026 연구실 활동 33개 앨범(사진 139장) — 경북대학교 에너지화학공학과 ACE² Lab.
keywords: >-
  경북대학교 에너지화학공학과 갤러리, 경북대 에너지화학공학과 연구실 사진, 경북대 화학공학 연구실 일상, ACE² Lab 갤러리,
  2026 MRS Fall Meeting, 보스턴 학술대회, Yuri Gogotsi, MXene, 학과 발전기금 전달식, 장학기금 기탁,
  Chem Frontier 시상식, 켐프론티어 장관상 시상식, 산업통상부장관상 시상식, 한국화학공학회 학술대회 발표, 한국전기화학회 학술대회, 한국공업화학회 학술대회,
  석사학위 디펜스, 대학원 연구실 세미나, 상주캠퍼스 7호관, 임창용 교수, 김태욱 교수
og_image: /assets/img/awards/award_2026_chemfrontier_ceremony.jpg
permalink: /gallery/
nav: true
nav_order: 7
ace2_editorial: true
---

{% assign albums_by_year = site.data.gallery | group_by: "year" | sort: "name" | reverse %}
{% assign photo_total = 0 %}
{% for a in site.data.gallery %}
{% assign photo_total = photo_total | plus: a.photos.size %}
{% endfor %}

{% capture hero_badges %}
<span class="hero-badge"><i class="fa-solid fa-images" aria-hidden="true"></i> <span data-i18n-ko="{{ site.data.gallery.size }}개 앨범" data-i18n-en="{{ site.data.gallery.size }} Albums" data-i18n-ja="{{ site.data.gallery.size }}件のアルバム" data-i18n-zh="{{ site.data.gallery.size }}个相册">{{ site.data.gallery.size }}개 앨범</span></span>
<span class="hero-badge"><i class="fa-solid fa-camera" aria-hidden="true"></i> <span data-i18n-ko="사진 {{ photo_total }}장" data-i18n-en="{{ photo_total }} Photos" data-i18n-ja="{{ photo_total }}枚の写真" data-i18n-zh="{{ photo_total }}张照片">사진 {{ photo_total }}장</span></span>
<span class="hero-badge"><i class="fa-solid fa-calendar" aria-hidden="true"></i> <span data-i18n-ko="{{ albums_by_year.last.name }}년부터" data-i18n-en="Since {{ albums_by_year.last.name }}" data-i18n-ja="{{ albums_by_year.last.name }}年から" data-i18n-zh="{{ albums_by_year.last.name }}年至今">{{ albums_by_year.last.name }}년부터</span></span>
{% endcapture %}

{% include hero_banner.liquid
  variant="page"
  i18n_prefix="hero.gallery"
  label="경북대학교 에너지화학공학과 · ACE² LAB"
  title="연구실 갤러리"
  subtitle="학회 발표, 학위 심사 및 연구실 활동 기록"
  subtitle_en="Conferences, defenses and moments from ACE² Lab, newest first."
  badges=hero_badges
%}

<div class="ed-page">

  <div class="ed-rail">
    {% for group in albums_by_year %}
      <section class="ed-rail__row" id="gallery-{{ group.name }}" aria-label="{{ group.name }}">
        <h2 class="ed-rail__year">{{ group.name }}</h2>
        <ul class="ed-albums" role="list">
          {% for a in group.items %}
            {% assign dp = a.date | remove: " " | split: "." %}
            {% assign is_lcp_cover = false %}
            {% if forloop.parentloop.first and forloop.first %}
              {% assign is_lcp_cover = true %}
            {% endif %}
            {% assign has_captions = false %}
            {% for p in a.photos %}
              {% if p.caption %}{% assign has_captions = true %}{% break %}{% endif %}
            {% endfor %}
            <li class="ed-album{% if has_captions %} ed-album--captioned{% endif %}" id="album-{{ a.id }}">
              {% if a.cover and a.cover != "" %}
                <figure class="ed-album__cover">
                  {% if a.cover contains "assets/" %}
                    {% assign cover_src = a.cover %}
                  {% else %}
                    {% assign cover_src = a.cover | prepend: '/assets/img/' %}
                  {% endif %}
                  {% assign cover_thumb = cover_src | ace2_thumb_webp %}
                  <picture class="ace2-pic">
                    {% if cover_thumb != "" %}<source srcset="{{ cover_thumb | relative_url }}" type="image/webp">{% endif %}
                    <img
                      src="{{ cover_src | relative_url }}"
                      alt="{{ a.alt | default: a.title | escape }}"
                      {% if is_lcp_cover %}
                        loading="eager"
                        fetchpriority="high"
                      {% else %}
                        loading="lazy"
                      {% endif %}
                      decoding="async"
                      data-zoomable
                    >
                  </picture>
                  {% if a.photos and a.photos.size > 1 %}
                    <span class="ed-album__badge"><i class="fa-solid fa-camera" aria-hidden="true"></i> {{ a.photos.size }}</span>
                  {% endif %}
                </figure>
              {% endif %}
              <time class="ed-album__date" datetime="{{ dp[0] }}-{{ dp[1] | prepend: '0' | slice: -2, 2 }}-{{ dp[2] | prepend: '0' | slice: -2, 2 }}">
                {{- dp[0] }}.{{ dp[1] | prepend: "0" | slice: -2, 2 }}.{{ dp[2] | prepend: "0" | slice: -2, 2 -}}
              </time>
              <div class="ed-album__title">{{ a.title | escape }}</div>
              {% if a.description and a.description != "" %}
                <p class="ed-album__desc">{{ a.description | escape }}</p>
              {% endif %}
              {% if a.photos and a.photos.size > 1 %}
                <details class="ed-album__expansion">
                  <summary class="ed-album__expansion-toggle">
                    <span data-i18n-term>사진 전체 보기 ({{ a.photos.size }}장)</span>
                    <i class="fa-solid fa-chevron-down" aria-hidden="true"></i>
                  </summary>
                  <div class="ed-album__grid{% if has_captions %} ed-album__grid--captioned{% endif %}">
                    {% for p in a.photos %}
                      {% assign p_src = p.src | default: p %}
                      {% assign p_cap = p.caption | default: "" %}
                      {% assign photo_thumb = p_src | ace2_thumb_webp %}
                      <figure class="ed-album__thumb{% if has_captions %} ed-album__thumb--captioned{% endif %}">
                        {% if has_captions %}
                          <div class="ed-album__thumb-media{% if p.fit == 'contain' %} ed-album__thumb-media--contain{% endif %}">
                            <picture class="ace2-pic">
                              {% if photo_thumb != "" %}<source srcset="{{ photo_thumb | relative_url }}" type="image/webp">{% endif %}
                              <img
                                src="{{ p_src | relative_url }}"
                                alt="{% if p_cap != '' %}{{ p_cap | escape }}{% else %}{{ a.title | escape }} - photo {{ forloop.index }}{% endif %}"
                                loading="lazy"
                                decoding="async"
                                data-zoomable
                              >
                            </picture>
                          </div>
                          {% if p_cap != "" %}
                            <figcaption class="ed-album__caption">{{ p_cap | escape }}</figcaption>
                          {% endif %}
                        {% else %}
                          <picture class="ace2-pic">
                            {% if photo_thumb != "" %}<source srcset="{{ photo_thumb | relative_url }}" type="image/webp">{% endif %}
                            <img
                              src="{{ p_src | relative_url }}"
                              alt="{{ a.title | escape }} - photo {{ forloop.index }}"
                              loading="lazy"
                              decoding="async"
                              data-zoomable
                            >
                          </picture>
                        {% endif %}
                      </figure>
                    {% endfor %}
                  </div>
                </details>
              {% endif %}
            </li>
          {% endfor %}
        </ul>
      </section>
    {% endfor %}
  </div>

</div>

<script src="{{ '/assets/js/image_lightbox.js' | relative_url | bust_file_cache }}"></script>
