---
layout: about
title: 소개
permalink: /
subtitle: Advanced Chemical & Energy Engineering Laboratory | KNU
description: >-
  경북대 에너지화학공학과 ACE² Lab(임창용·김태욱 교수). Chem Frontier 2년 연속 전국 1위·이차전지·IPL 광열·MXene 센서 연구, 대학원·학부연구생 상시 모집.

selected_papers: false # Option B: rendered in-body dual-column grid
social: false # clean academic minimalism

announcements:
  enabled: false # Option B: rendered in-body dual-column grid
  scrollable: false
  limit: 6

latest_posts:
  enabled: false
ace2_editorial: true
---

{% capture hero_badges %}
<span class="hero-badge"><i class="fa-solid fa-bolt" aria-hidden="true"></i> <span data-i18n="hero.home.badge_es">슈퍼커패시터·이차전지</span></span>
<span class="hero-badge"><i class="fa-solid fa-wand-magic-sparkles" aria-hidden="true"></i> <span data-i18n="hero.home.badge_ipl">초고속 펄스광(IPL) 광열 나노공정</span></span>
<span class="hero-badge"><i class="fa-solid fa-microchip" aria-hidden="true"></i> <span data-i18n="hero.home.badge_sensors">유연 생체·환경 센서</span></span>
<span class="hero-badge"><i class="fa-solid fa-layer-group" aria-hidden="true"></i> <span data-i18n="hero.home.badge_mxene">2D MXene 나노소재</span></span>
{% endcapture %}

{% capture hero_actions %}
<a href="#research-areas" class="hero-action-btn hero-action-btn--primary"><i class="fa-solid fa-compass" aria-hidden="true"></i> <span data-i18n="hero.home.act_research">핵심 연구분야</span></a>
<a href="{{ '/members/' | relative_url }}" class="hero-action-btn hero-action-btn--outline"><i class="fa-solid fa-users" aria-hidden="true"></i> <span data-i18n="hero.home.act_team">연구실 구성원</span></a>
<a href="{{ '/publications/' | relative_url }}" class="hero-action-btn hero-action-btn--outline"><i class="fa-solid fa-book-open" aria-hidden="true"></i> <span data-i18n="hero.home.act_pubs">연구성과 (논문·특허)</span></a>
<a href="{{ '/chem-frontier/' | relative_url }}" class="hero-action-btn hero-action-btn--outline"><i class="fa-solid fa-trophy" aria-hidden="true"></i> <span data-i18n="hero.home.act_chemfrontier">Chem Frontier 2년 연속 전국 1위</span></a>
<a href="#contact" class="hero-action-btn hero-action-btn--outline"><i class="fa-solid fa-paper-plane" aria-hidden="true"></i> <span data-i18n="hero.home.act_contact">연구참여·문의</span></a>
{% endcapture %}

{% include hero_banner.liquid
  variant="home"
  i18n_prefix="hero.home"
  label="경북대학교 과학기술대학 에너지화학공학과 · ACE² LAB"
  title="차세대 화학 및 에너지 공학 연구실"
  subtitle="Advanced Chemical & Energy Engineering Laboratory · 공동 연구책임자 임창용 교수 · 김태욱 교수"
  subtitle_en="Department of Energy Chemical Engineering, College of Science and Technology, Kyungpook National University"
  badges=hero_badges
  actions=hero_actions
%}

<div class="lab-mission-section">
  <div class="lab-mission-quote">
    <p class="lab-mission-quote__en" data-i18n="home.mission.en">
      Pioneering ultrafast photonic nanomanufacturing and functional nanomaterials for high-capacity electrochemical energy storage and wearable bio-environmental devices.
    </p>
    <p class="lab-mission-quote__ko" data-i18n="home.mission.ko">
      초고속 광열처리 나노공정과 기능성 나노소재 설계를 융합하여, 차세대 하이브리드 에너지 저장 소자 및 고민감도 유연 센서 기술을 혁신합니다.
    </p>
  </div>

{% assign active_members = site.data.members | where_exp: "m", "m.group != 'alumni' and m.group != 'ai' and m.on_campus != false and m.stat_role != '학연과정(석사)'" %}
{% capture intl_raw %}{% bibliography_count -f papers %}{% endcapture %}
{% assign total_intl = intl_raw | strip | plus: 0 %}

  <div class="lab-stats-grid">
    <div class="lab-stat-card">
      <div class="lab-stat-card__icon"><i class="fa-solid fa-users" aria-hidden="true"></i></div>
      <div class="lab-stat-card__number">{{ active_members.size }}</div>
      <div class="lab-stat-card__label" data-i18n="home.stat.researchers">연구실 구성원</div>
      <div class="lab-stat-card__desc" data-i18n="home.stat.researchers_desc">공동 연구책임자 2명 · 대학원생 및 학부연구생</div>
    </div>
    <div class="lab-stat-card">
      <div class="lab-stat-card__icon"><i class="fa-solid fa-book-bookmark" aria-hidden="true"></i></div>
      <div class="lab-stat-card__number">{{ total_intl }}</div>
      <div class="lab-stat-card__label" data-i18n="home.stat.papers">SCI(E) 국제학술지 논문</div>
      <div class="lab-stat-card__desc" data-i18n="home.stat.papers_desc">동료심사 국제 저명 학술지 발표 논문</div>
    </div>
    <div class="lab-stat-card">
      <div class="lab-stat-card__icon"><i class="fa-solid fa-atom" aria-hidden="true"></i></div>
      <div class="lab-stat-card__number">5</div>
      <div class="lab-stat-card__label" data-i18n="home.stat.pillars">핵심 연구 분야</div>
      <div class="lab-stat-card__desc" data-i18n="home.stat.pillars_desc">2D MXene · 다차원 나노소재 · IPL 나노공정 · 에너지 저장 · 유연 센서</div>
    </div>
    <div class="lab-stat-card">
      <div class="lab-stat-card__icon"><i class="fa-solid fa-building-columns" aria-hidden="true"></i></div>
      <div class="lab-stat-card__number">2020</div>
      <div class="lab-stat-card__label" data-i18n="home.stat.established">경북대 연구실 설립</div>
      <div class="lab-stat-card__desc" data-i18n="home.stat.established_desc">2020년 설립 · 경북대학교 에너지화학공학과</div>
    </div>
  </div>
</div>

<section class="lab-about" aria-labelledby="about-lab-title">
  <h2 id="about-lab-title" class="lab-about__title" data-i18n="home.about.title">차세대 화학 및 에너지 공학 연구실 — 초고속 펄스광(IPL) 광열 나노공정·2D MXene·슈퍼커패시터·유연 센서 연구</h2>
  <p class="lab-about__lead" data-i18n="home.about.lead">
    ACE² Lab(차세대 화학 및 에너지 공학 연구실)은 경북대학교 과학기술대학 에너지화학공학과에서 임창용 교수와 김태욱 교수가 공동 연구책임자(Co-PIs)로 이끄는 화학공학·에너지공학 융합 연구실입니다. 초고속 펄스광(Intense Pulsed Light, IPL) 광열 나노공정과 2D MXene 등 원자층 2차원 소재 및 기능성 나노아키텍처 제어를 융합하여, 고출력·고밀도 슈퍼커패시터·이차전지 에너지 저장 소자와 고감도 유연 생체·환경 센서를 개발합니다. 한국화학공학회 Chem Frontier(켐프론티어) 창의설계 경진대회 2년 연속 전국 1위(2025·2026 산업통상부장관상) 및 3년 연속 최상위 입상(2024 대상 포함)을 달성하는 등 학부연구생과 대학원생을 세계적 수준으로 양성하고 있습니다.
  </p>

  <div class="lab-about__pillars">
    <a href="{{ '/research/#mxene' | relative_url }}" class="lab-about__pillar">
      <div class="lab-about__pillar-icon"><i class="fa-solid fa-layer-group" aria-hidden="true"></i></div>
      <h3 class="lab-about__pillar-title"><span data-i18n="home.about.p1_title">2D MXene 나노소재 합성</span> <i class="fa-solid fa-arrow-right lab-about__pillar-arrow" aria-hidden="true"></i></h3>
      <p class="lab-about__pillar-desc" data-i18n="home.about.p1_desc">마이크로파 가속 식각으로 합성한 Ti₃C₂Tₓ 나노시트와 콜로이드 분산액·자립형 필름</p>
    </a>
    <a href="{{ '/research/#nanomaterials' | relative_url }}" class="lab-about__pillar">
      <div class="lab-about__pillar-icon"><i class="fa-solid fa-cubes" aria-hidden="true"></i></div>
      <h3 class="lab-about__pillar-title"><span data-i18n="home.about.p2_title">다차원 기능성 나노소재 합성</span> <i class="fa-solid fa-arrow-right lab-about__pillar-arrow" aria-hidden="true"></i></h3>
      <p class="lab-about__pillar-desc" data-i18n="home.about.p2_desc">금속·금속산화물 나노입자, 전기방사 섬유, CNT, 그래핀, MOF와 환경 촉매 소재</p>
    </a>
    <a href="{{ '/research/#photonic' | relative_url }}" class="lab-about__pillar">
      <div class="lab-about__pillar-icon"><i class="fa-solid fa-bolt" aria-hidden="true"></i></div>
      <h3 class="lab-about__pillar-title"><span data-i18n="home.about.p3_title">초고속 펄스광(IPL) 나노공정</span> <i class="fa-solid fa-arrow-right lab-about__pillar-arrow" aria-hidden="true"></i></h3>
      <p class="lab-about__pillar-desc" data-i18n="home.about.p3_desc">초고속 펄스광(Intense Pulsed Light) 기반 비평형 광열 소결·표면 개질 및 고전도성 유연 전극 나노공정</p>
    </a>
    <a href="{{ '/research/#energy-storage' | relative_url }}" class="lab-about__pillar">
      <div class="lab-about__pillar-icon"><i class="fa-solid fa-battery-three-quarters" aria-hidden="true"></i></div>
      <h3 class="lab-about__pillar-title"><span data-i18n="home.about.p4_title">배터리 · 슈퍼커패시터</span> <i class="fa-solid fa-arrow-right lab-about__pillar-arrow" aria-hidden="true"></i></h3>
      <p class="lab-about__pillar-desc" data-i18n="home.about.p4_desc">MXene 음극과 다공성 나노구조 전극 기반의 이차전지 및 하이브리드 슈퍼커패시터</p>
    </a>
    <a href="{{ '/research/#sensors' | relative_url }}" class="lab-about__pillar">
      <div class="lab-about__pillar-icon"><i class="fa-solid fa-wave-square" aria-hidden="true"></i></div>
      <h3 class="lab-about__pillar-title"><span data-i18n="home.about.p5_title">가스센서 · 유연센서</span> <i class="fa-solid fa-arrow-right lab-about__pillar-arrow" aria-hidden="true"></i></h3>
      <p class="lab-about__pillar-desc" data-i18n="home.about.p5_desc">고감도 유연 촉각·호흡 센서와 머신러닝 결합 나노 전자코(E-nose) 실시간 모니터링 소자</p>
    </a>
  </div>

  <p class="lab-about__pis-intro" data-i18n="home.copi.intro">본 연구실은 두 명의 공동 연구책임자(Co-Principal Investigators)가 함께 이끌고 있습니다:</p>

{% assign pis = site.data.members | where: "group", "pi" | sort: "order" %}

  <div class="pi-showcase">
    {% for pi in pis %}
      <article class="pi-showcase-card" id="pi-{{ pi.id }}">
        <header class="pi-showcase-card__head">
          <div class="pi-showcase-card__portrait">
            {% assign pi_thumb = pi.photo | ace2_thumb_webp %}
            <picture class="ace2-pic">
              {% if pi_thumb != '' %}<source srcset="{{ pi_thumb | relative_url }}" type="image/webp">{% endif %}
              <img
                src="{{ pi.photo | relative_url }}"
                alt="{{ pi.display_name_en | default: pi.name_en }}"
                class="pi-showcase-card__img"
                style="object-position: {{ pi.photo_position | default: 'center top' }};"
                loading="lazy"
                decoding="async"
              >
            </picture>
          </div>
          <div class="pi-showcase-card__id">
            <div class="pi-showcase-card__role">
              <span class="pi-role-tag" data-i18n="home.copi.role_tag">공동 연구책임자</span>
              <span class="pi-rank-tag" data-i18n-term>{{ pi.title_ko }}</span>
            </div>
            <h3 class="pi-showcase-card__name">
              {{ pi.display_name_en | default: pi.name_en }}
              <span class="pi-showcase-card__name-ko">{{ pi.display_name_ko | default: pi.name_ko }}</span>
            </h3>
            <div class="pi-showcase-card__affil" data-i18n-term>{{ pi.affiliation_ko }}</div>
          </div>
        </header>

        <p
          class="pi-showcase-card__bio"
          data-i18n-ko="{{ pi.card_summary | default: pi.summary | escape }}"
          data-i18n-en="{{ pi.card_summary_i18n.en | default: pi.summary_i18n.en | escape }}"
          data-i18n-ja="{{ pi.card_summary_i18n.ja | default: pi.summary_i18n.ja | escape }}"
          data-i18n-zh="{{ pi.card_summary_i18n.zh | default: pi.summary_i18n.zh | escape }}"
        >{{ pi.card_summary | default: pi.summary }}</p>

        <div class="pi-trail">
          <div class="pi-trail__section">
            <div class="pi-trail__label" data-i18n="home.copi.career">주요 경력</div>
            <ol class="pi-path" aria-label="Career path of {{ pi.name_en }}">
              {% for step in pi.career_highlights %}
                {% assign s_org_term = site.data.i18n.terms[step.org] %}
                {% assign s_role_term = site.data.i18n.terms[step.role] %}
                <li class="pi-path__node pi-path__node--{{ step.kind | default: 'academia' }}{% if step.brand %} pi-path__node--brand-{{ step.brand }}{% endif %}">
                  <span class="pi-path__period" data-i18n-term>{{ step.period }}</span>
                  <span class="pi-path__org" data-i18n-term data-orig-term="{{ step.org | escape }}">{{ s_org_term.ko | default: step.org }}</span>
                  <span class="pi-path__role" data-i18n-term data-orig-term="{{ step.role | escape }}">{{ s_role_term.ko | default: step.role }}</span>
                  {% if step.note %}{% assign s_note_term = site.data.i18n.terms[step.note] %}<span class="pi-path__note" data-i18n-term data-orig-term="{{ step.note | escape }}">{{ s_note_term.ko | default: step.note }}</span>{% endif %}
                </li>
              {% endfor %}
            </ol>
          </div>
          <div class="pi-trail__section pi-trail__section--education">
            <div class="pi-trail__label" data-i18n="home.copi.education">학력</div>
            <ol class="pi-path pi-path--education" aria-label="Education of {{ pi.name_en }}">
              {% for deg in pi.degrees %}
                {% assign deg_org_term = site.data.i18n.terms[deg.org] %}
                {% assign deg_role_term = site.data.i18n.terms[deg.role] %}
                <li class="pi-path__node pi-path__node--academia pi-path__node--degree{% if deg.brand %} pi-path__node--brand-{{ deg.brand }}{% endif %}">
                  <span class="pi-path__period" data-i18n-term>{{ deg.period }}</span>
                  <span class="pi-path__org" data-i18n-term data-orig-term="{{ deg.org | escape }}">{{ deg_org_term.ko | default: deg.org }}</span>
                  <span class="pi-path__role" data-i18n-term data-orig-term="{{ deg.role | escape }}">{{ deg_role_term.ko | default: deg.role }}</span>
                  {% if deg.note %}{% assign deg_note_term = site.data.i18n.terms[deg.note] %}<span class="pi-path__note" data-i18n-term data-orig-term="{{ deg.note | escape }}">{{ deg_note_term.ko | default: deg.note }}</span>{% endif %}
                </li>
              {% endfor %}
            </ol>
          </div>
        </div>

        <div class="pi-showcase-card__topics">
          {% for t in pi.topics limit: 4 %}
            <span class="pi-topic-pill">{{ t }}</span>
          {% endfor %}
          {% if pi.topics.size > 4 %}
            {% assign extra_count = pi.topics.size | minus: 4 %}
            <a href="{{ '/members/' | relative_url }}#{{ pi.id | split: '-' | last }}" class="pi-topic-pill pi-topic-pill--more">+{{ extra_count }} more</a>
          {% endif %}
        </div>

        <div class="pi-showcase-card__actions">
          <div class="pi-showcase-card__links">
            {% if pi.email and pi.email != "" %}
              <a href="mailto:{{ pi.email }}" class="pi-action-btn" title="Email" aria-label="Email">
                <i class="fa-solid fa-envelope" aria-hidden="true"></i> <span>Email</span>
              </a>
            {% endif %}
            {% if pi.links.scholar and pi.links.scholar != "" %}
              <a href="{{ pi.links.scholar }}" target="_blank" rel="noopener" class="pi-action-btn" title="Google Scholar" aria-label="Google Scholar">
                <i class="ai ai-google-scholar" aria-hidden="true"></i> <span>Scholar</span>
              </a>
            {% endif %}
            {% if pi.links.orcid and pi.links.orcid != "" %}
              <a href="{{ pi.links.orcid }}" target="_blank" rel="noopener" class="pi-action-btn" title="ORCID" aria-label="ORCID">
                <i class="ai ai-orcid" aria-hidden="true"></i> <span>ORCID</span>
              </a>
            {% endif %}
            {% if pi.links.researchgate and pi.links.researchgate != "" %}
              <a href="{{ pi.links.researchgate }}" target="_blank" rel="noopener" class="pi-action-btn" title="ResearchGate" aria-label="ResearchGate">
                <i class="ai ai-researchgate" aria-hidden="true"></i> <span>ResearchGate</span>
              </a>
            {% endif %}
            {% if pi.links.github and pi.links.github != "" %}
              <a href="{{ pi.links.github }}" target="_blank" rel="noopener" class="pi-action-btn" title="GitHub" aria-label="GitHub">
                <i class="fa-brands fa-github" aria-hidden="true"></i> <span>GitHub</span>
              </a>
            {% endif %}
          </div>
          <a href="{{ '/members/' | relative_url }}#{{ pi.id | split: '-' | last }}" class="pi-action-profile" title="View full profile">
            <span data-i18n="home.copi.full_cv">상세 프로필</span> <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
          </a>
        </div>
      </article>
    {% endfor %}

  </div>
</section>

---

<div class="home-section-header">
  <h2 id="research-areas" data-i18n="home.areas.title">핵심 연구 분야</h2>
  <a href="{{ '/research/' | relative_url }}" class="selected-papers-block__all-link">
    <span data-i18n="home.areas.all">연구분야 상세 보기</span> <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
  </a>
</div>

<div class="research-grid research-grid--bento-5">
  <a href="{{ '/research/' | relative_url }}#mxene" class="research-card" id="area-01">
    <div class="research-card__media">
      {% assign area1_thumb = '/assets/img/research/cover01_mxene_synthesis_card.jpg' | ace2_thumb_webp %}
      <picture class="ace2-pic">
        {% if area1_thumb != '' %}<source srcset="{{ area1_thumb | relative_url }}" type="image/webp">{% endif %}
        <img
          src="{{ '/assets/img/research/cover01_mxene_synthesis_card.jpg' | relative_url }}"
          alt="2D MXene Synthesis"
          loading="lazy"
          decoding="async"
        >
      </picture>
      <span class="research-card__badge">Area 01</span>
    </div>
    <div class="research-card__content">
      <h3 class="research-card__title" data-i18n="home.about.p1_title">2D MXene 나노소재 합성</h3>
      <div class="research-card__desc" data-i18n="home.areas.c1_desc">
        마이크로파로 층상 MAX 상의 Al 층 식각을 가속해 2D MXene 나노시트를 합성하고, 이를 콜로이드 분산액과 자립형 필름으로 가공합니다.
      </div>
      <div class="research-card__topics">
        <span class="research-topic-chip">Microwave MAX Etching</span>
        <span class="research-topic-chip">2D MXene Nanosheets</span>
        <span class="research-topic-chip">Colloid & Freestanding Film</span>
      </div>
    </div>
  </a>

  <a href="{{ '/research/' | relative_url }}#nanomaterials" class="research-card" id="area-02">
    <div class="research-card__media">
      {% assign area2_thumb = '/assets/img/research/cover02_functional_nanomaterials_card.jpg' | ace2_thumb_webp %}
      <picture class="ace2-pic">
        {% if area2_thumb != '' %}<source srcset="{{ area2_thumb | relative_url }}" type="image/webp">{% endif %}
        <img
          src="{{ '/assets/img/research/cover02_functional_nanomaterials_card.jpg' | relative_url }}"
          alt="Multidimensional Functional Nanomaterials"
          loading="lazy"
          decoding="async"
        >
      </picture>
      <span class="research-card__badge">Area 02</span>
    </div>
    <div class="research-card__content">
      <h3 class="research-card__title" data-i18n="home.about.p2_title">다차원 기능성 나노소재 합성</h3>
      <div class="research-card__desc" data-i18n="home.areas.c2_desc">
        금속·금속산화물 나노입자(0D), 전기방사 나노섬유·CNT(1D), 그래핀(2D), 다공성 MOF(3D)를 아우르는 0D-3D 기능성 나노소재를 합성하고 복합화합니다.
      </div>
      <div class="research-card__topics">
        <span class="research-topic-chip">Electrospinning · CNT · Graphene</span>
        <span class="research-topic-chip">0D Metal & Oxide NPs</span>
        <span class="research-topic-chip">3D Porous MOFs</span>
      </div>
    </div>
  </a>

  <a href="{{ '/research/' | relative_url }}#photonic" class="research-card" id="area-03">
    <div class="research-card__media">
      {% assign area3_thumb = '/assets/img/research/cover03_ipl_photonic_process_card.jpg' | ace2_thumb_webp %}
      <picture class="ace2-pic">
        {% if area3_thumb != '' %}<source srcset="{{ area3_thumb | relative_url }}" type="image/webp">{% endif %}
        <img
          src="{{ '/assets/img/research/cover03_ipl_photonic_process_card.jpg' | relative_url }}"
          alt="Xenon IPL Nanomanufacturing"
          loading="lazy"
          decoding="async"
        >
      </picture>
      <span class="research-card__badge">Area 03</span>
    </div>
    <div class="research-card__content">
      <h3 class="research-card__title" data-i18n="home.about.p3_title">초고속 펄스광(IPL) 나노공정</h3>
      <div class="research-card__desc" data-i18n="home.areas.c3_desc">
        밀리초 단위의 제논 플래시로 유연한 폴리이미드 필름 위에 구리 배선을 소결하고 다공성 그래핀을 형성하는 공정을 연구합니다.
      </div>
      <div class="research-card__topics">
        <span class="research-topic-chip">Xenon IPL Flash</span>
        <span class="research-topic-chip">Cu Photonic Sintering</span>
        <span class="research-topic-chip">Flash-Induced Graphene</span>
      </div>
    </div>
  </a>

  <a href="{{ '/research/' | relative_url }}#energy-storage" class="research-card" id="area-04">
    <div class="research-card__media">
      {% assign area4_thumb = '/assets/img/research/cover04_battery_supercapacitor_card.jpg' | ace2_thumb_webp %}
      <picture class="ace2-pic">
        {% if area4_thumb != '' %}<source srcset="{{ area4_thumb | relative_url }}" type="image/webp">{% endif %}
        <img
          src="{{ '/assets/img/research/cover04_battery_supercapacitor_card.jpg' | relative_url }}"
          alt="Battery · Supercapacitor"
          loading="lazy"
          decoding="async"
        >
      </picture>
      <span class="research-card__badge">Area 04</span>
    </div>
    <div class="research-card__content">
      <h3 class="research-card__title" data-i18n="home.about.p4_title">배터리 · 슈퍼커패시터</h3>
      <div class="research-card__desc" data-i18n="home.areas.c4_desc">
        MXene 층간의 Li⁺ 저장과 다공성 탄소 표면의 음이온 흡착을 결합해 에너지와 출력의 균형을 추구하는 하이브리드 셀을 연구합니다.
      </div>
      <div class="research-card__topics">
        <span class="research-topic-chip">2D MXene Li⁺ Anode</span>
        <span class="research-topic-chip">3D Porous Carbon EDL</span>
        <span class="research-topic-chip">Hybrid Energy Cell</span>
      </div>
    </div>
  </a>

  <a href="{{ '/research/' | relative_url }}#sensors" class="research-card" id="area-05">
    <div class="research-card__media">
      {% assign area5_thumb = '/assets/img/research/cover05_gas_flexible_sensor_card.jpg' | ace2_thumb_webp %}
      <picture class="ace2-pic">
        {% if area5_thumb != '' %}<source srcset="{{ area5_thumb | relative_url }}" type="image/webp">{% endif %}
        <img
          src="{{ '/assets/img/research/cover05_gas_flexible_sensor_card.jpg' | relative_url }}"
          alt="Gas · Flexible Sensor"
          loading="lazy"
          decoding="async"
        >
      </picture>
      <span class="research-card__badge">Area 05</span>
    </div>
    <div class="research-card__content">
      <h3 class="research-card__title" data-i18n="home.about.p5_title">가스센서 · 유연센서</h3>
      <div class="research-card__desc" data-i18n="home.areas.c5_desc">
        유연한 폴리이미드 위에 그래핀 감지층과 금 빗살전극을 결합해 NO₂를 가역적으로 감지하는 센서를 연구합니다.
      </div>
      <div class="research-card__topics">
        <span class="research-topic-chip">Conformal Gold IDE</span>
        <span class="research-topic-chip">Graphene Sensing Layer</span>
        <span class="research-topic-chip">Reversible NO₂ Response</span>
      </div>
    </div>
  </a>
</div>

<section class="ai-operations-section" id="ai-operations" aria-labelledby="ai-ops-title">
  <div class="ai-operations-card">
    <div class="ai-operations-card__avatar-col">
      {% assign jian_thumb = '/assets/img/lee_ji_an_avatar_circle.png' | ace2_thumb_webp %}
      <picture class="ace2-pic">
        {% if jian_thumb != '' %}<source srcset="{{ jian_thumb | relative_url }}" type="image/webp">{% endif %}
        <img
          src="{{ '/assets/img/lee_ji_an_avatar_circle.png' | relative_url }}"
          alt="Jian Lee (이지안)"
          class="ai-operations-card__avatar"
          loading="lazy"
          decoding="async"
        >
      </picture>
      <span class="ai-operations-card__badge" data-i18n="home.ai.badge">AI 연구행정 에이전트</span>
    </div>
    <div class="ai-operations-card__content">
      <div class="ai-operations-card__header">
        <h2 id="ai-ops-title" class="ai-operations-card__title">
          <span data-i18n="home.ai.title">스마트 연구실 운영 시스템</span>
          <span class="ai-operations-card__name">이지안 · Jian Lee</span>
        </h2>
        <a href="{{ '/members/' | relative_url }}#ai-staff" class="ai-operations-card__profile-link">
          <span data-i18n="home.ai.meet_link">구성원 소개에서 지안이 보기</span> <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </a>
      </div>
      <p class="ai-operations-card__slogan" data-i18n="home.ai.slogan">
        퇴근도 커피도 없는 ACE² Lab의 디지털 동료. 초안은 지안이, 결정은 PI가.
      </p>
      <p class="ai-operations-card__desc" data-i18n="home.ai.desc">
        ACE² Lab은 연구 행정과 일상 커뮤니케이션에 인공지능 에이전트를 실전 도입하여, 연구진이 고부가가치 실험과 창의적 연구에 온전히 몰입할 수 있는 환경을 만듭니다.
      </p>
      <div class="ai-operations-card__duties">
        <span class="ai-duty-chip"><i class="fa-solid fa-file-invoice-dollar" aria-hidden="true"></i> <span data-i18n="home.ai.duty1">PI 행정 전반 보조 (연구비·출장·정산·학과)</span></span>
        <span class="ai-duty-chip"><i class="fa-solid fa-globe" aria-hidden="true"></i> <span data-i18n="home.ai.duty2">연구실 공식 웹사이트 및 디지털 콘텐츠 운영 보조</span></span>
        <span class="ai-duty-chip"><i class="fa-solid fa-flask-vial" aria-hidden="true"></i> <span data-i18n="home.ai.duty3">연구 데이터·학술 문헌 모니터링 및 연구 진행 보조</span></span>
        <span class="ai-duty-chip"><i class="fa-brands fa-slack" aria-hidden="true"></i> <span data-i18n="home.ai.duty4">연구실 슬랙 공지 브리핑 및 일정 조율</span></span>
      </div>
    </div>
  </div>
</section>

{% capture closing_ko %}연구 프로젝트에 대한 상세 설명은 <a href="{{ '/research/' | relative_url }}">연구분야</a> 페이지, 보유 연구 장비는 <a href="{{ '/facilities/' | relative_url }}">연구시설</a> 페이지, 연구진 정보는 <a href="{{ '/members/' | relative_url }}">구성원</a> 페이지에서 확인하실 수 있습니다.{% endcapture %}
{% capture closing_en %}Project details are on the <a href="{{ '/research/' | relative_url }}">Research</a> page, our instruments on the <a href="{{ '/facilities/' | relative_url }}">Facilities</a> page, and the team on the <a href="{{ '/members/' | relative_url }}">Members</a> page.{% endcapture %}
{% capture closing_ja %}研究プロジェクトの詳細は<a href="{{ '/research/' | relative_url }}">研究分野</a>ページ、保有する研究設備は<a href="{{ '/facilities/' | relative_url }}">研究設備</a>ページ、研究メンバーは<a href="{{ '/members/' | relative_url }}">メンバー</a>ページでご覧いただけます。{% endcapture %}
{% capture closing_zh %}研究项目详情请见<a href="{{ '/research/' | relative_url }}">研究领域</a>页面，研究设备请见<a href="{{ '/facilities/' | relative_url }}">研究设施</a>页面，团队成员请见<a href="{{ '/members/' | relative_url }}">成员</a>页面。{% endcapture %}

<p class="lab-about__closing" data-i18n-mode="html" data-i18n-ko="{{ closing_ko | escape }}" data-i18n-en="{{ closing_en | escape }}" data-i18n-ja="{{ closing_ja | escape }}" data-i18n-zh="{{ closing_zh | escape }}">{{ closing_ko }}</p>

---

<div class="home-dual-grid">
  <div class="home-dual-col--news">
    {% include news_feed.liquid %}
  </div>
  <div class="home-dual-col--papers">
    <div class="selected-papers-block">
      <div class="selected-papers-block__header">
        <h2 class="selected-papers-block__title">
          <i class="fa-solid fa-star" aria-hidden="true"></i> <span data-i18n="home.pubs.title">주요 발표 논문</span>
        </h2>
        <a href="{{ '/publications/' | relative_url }}" class="selected-papers-block__all-link">
          <span data-i18n="home.pubs.all">전체 논문</span> <i class="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </a>
      </div>
      <div class="publications">
        {% bibliography -q @*[selected=true]* %}
      </div>
    </div>
  </div>
</div>

<section class="lab-contact-strip" id="contact" aria-labelledby="contact-strip-title">
  <div class="lab-contact-strip__header">
    <h2 id="contact-strip-title" class="lab-contact-strip__title">
      <i class="fa-solid fa-location-dot" aria-hidden="true"></i> <span data-i18n="home.contact.title">연구실 위치 및 연락처</span>
    </h2>
    <p class="lab-contact-strip__address" data-i18n="footer.location">(37224) 경상북도 상주시 경상대로 2559, 경북대학교 7호관 4층 에너지화학공학과 (교수연구실: 7호관 411호·413호 · 학생연구실: 7호관 404호·406호)</p>
  </div>
  <div class="lab-contact-strip__grid">
    <div class="lab-contact-strip__item">
      <span class="lab-contact-strip__label" data-i18n="home.contact.pi_yim">임창용 교수 연구실</span>
      <span class="lab-contact-strip__val"><span data-i18n="home.contact.rm_411">경북대학교 7호관 411호</span> · <a href="mailto:cy.yim@knu.ac.kr">cy.yim@knu.ac.kr</a> · <a href="tel:+82545301331">054-530-1331</a></span>
    </div>
    <div class="lab-contact-strip__item">
      <span class="lab-contact-strip__label" data-i18n="home.contact.pi_kim">김태욱 교수 연구실</span>
      <span class="lab-contact-strip__val"><span data-i18n="home.contact.rm_413">경북대학교 7호관 413호</span> · <a href="mailto:taewook@knu.ac.kr">taewook@knu.ac.kr</a> · <a href="tel:+82545301332">054-530-1332</a></span>
    </div>
    <div class="lab-contact-strip__item">
      <span class="lab-contact-strip__label" data-i18n="home.contact.student_lab">대학원생·학부연구생 연구실 및 실험실</span>
      <span class="lab-contact-strip__val" data-i18n="home.contact.rm_406_labs">학생 연구실: 경북대학교 7호관 404호·406호 · 실험실: 7호관 403호 · 7호관 414호 · 8호관 313호</span>
    </div>
  </div>
  <div class="lab-recruit-box" id="recruit">
    <div class="lab-recruit-box__text">
      <h3 class="lab-recruit-box__title">
        <i class="fa-solid fa-user-plus" aria-hidden="true"></i>
        <span data-i18n="home.recruit.title">대학원생·학부연구생 모집 안내</span>
      </h3>
      <p class="lab-recruit-box__desc" data-i18n="home.recruit.desc">
        차세대 에너지 저장 소재, 초고속 펄스광(IPL) 광열 나노공정, 유연 센서 분야의 석·박사과정(석박통합과정 포함) 대학원생 및 학부연구생을 상시 모집합니다. 관심 연구분야와 간단한 자기소개·성적증명서를 두 연구책임자 이메일로 보내주시면 면담 일정을 안내드립니다.
      </p>
    </div>
    <div class="lab-recruit-box__actions">
      <a href="mailto:cy.yim@knu.ac.kr?subject=%5BACE2%20Lab%5D%20%EC%97%B0%EA%B5%AC%EC%B0%B8%EC%97%AC%20%EB%B0%8F%20%EC%A7%84%ED%95%99%20%EB%AC%B8%EC%9D%98" class="lab-recruit-btn lab-recruit-btn--primary">
        <i class="fa-solid fa-envelope" aria-hidden="true"></i> <span data-i18n="home.recruit.email_yim">임창용 교수 이메일 문의</span>
      </a>
      <a href="mailto:taewook@knu.ac.kr?subject=%5BACE2%20Lab%5D%20%EC%97%B0%EA%B5%AC%EC%B0%B8%EC%97%AC%20%EB%B0%8F%20%EC%A7%84%ED%95%99%20%EB%AC%B8%EC%9D%98" class="lab-recruit-btn lab-recruit-btn--primary">
        <i class="fa-solid fa-envelope" aria-hidden="true"></i> <span data-i18n="home.recruit.email_kim">김태욱 교수 이메일 문의</span>
      </a>
      <a href="{{ '/members/' | relative_url }}#join" class="lab-recruit-btn lab-recruit-btn--outline">
        <i class="fa-solid fa-users" aria-hidden="true"></i> <span data-i18n="home.recruit.more_members">지원 안내·구성원 보기</span>
      </a>
      <a href="{{ '/research/' | relative_url }}" class="lab-recruit-btn lab-recruit-btn--outline">
        <i class="fa-solid fa-compass" aria-hidden="true"></i> <span data-i18n="home.areas.all">연구분야 상세 보기</span>
      </a>
    </div>
  </div>
</section>

<script src="{{ '/assets/js/author_enrichment.js' | relative_url | bust_file_cache }}" defer></script>
<script src="{{ '/assets/js/image_lightbox.js' | relative_url | bust_file_cache }}" defer></script>
