---
layout: page
title: 연구분야
permalink: /research/
description: >-
  2D MXene 합성, 다차원 나노소재(MOF·그래핀), 초고속 펄스광(IPL) 나노공정, 이차전지·슈퍼커패시터, 가스·유연센서 — 경북대학교 에너지화학공학과 ACE² Lab(임창용·김태욱 교수) 5대 연구분야를 소개합니다.
keywords: >-
  경북대학교 에너지화학공학과 연구분야, 경북대학교 에너지화학공학과 연구실, 경북대학교 화학공학과, 경북대 화학공학과, 경북대 화학공학 연구실, 경북대학교 에너지공학부, 경북대 에너지공학부, 경북대 에너지공학 연구실, 대구경북 화학공학 연구실, 에너지 저장 소재, 이차전지 음극재, 슈퍼커패시터,
  고강도 펄스광, IPL 광소결, 2D MXene, MOF, 레이저 유도 그래핀, 유연 센서, 웨어러블 바이오센서, 가스 센서
nav: true
nav_order: 3
og_image: /assets/img/research/cover01_mxene_synthesis_hybrid.jpg
ace2_editorial: true
---

{% capture hero_badges %}
<a href="#mxene" class="hero-badge"><i class="fa-solid fa-layer-group" aria-hidden="true"></i> <span data-i18n="research.badge_p1">2D MXene 합성</span></a>
<a href="#nanomaterials" class="hero-badge"><i class="fa-solid fa-cubes" aria-hidden="true"></i> <span data-i18n="research.badge_p2">다차원 나노소재</span></a>
<a href="#photonic" class="hero-badge"><i class="fa-solid fa-bolt" aria-hidden="true"></i> <span data-i18n="research.badge_p3">IPL 나노공정</span></a>
<a href="#energy-storage" class="hero-badge"><i class="fa-solid fa-battery-three-quarters" aria-hidden="true"></i> <span data-i18n="research.badge_p4">배터리·슈퍼커패시터</span></a>
<a href="#sensors" class="hero-badge"><i class="fa-solid fa-wave-square" aria-hidden="true"></i> <span data-i18n="research.badge_p5">가스·유연센서</span></a>
<a href="{{ '/facilities/' | relative_url }}" class="hero-badge"><i class="fa-solid fa-cubes-stacked" aria-hidden="true"></i> <span data-i18n-ko="연구장비 바로가기 ({{ site.data.facilities.size }}대)" data-i18n-en="View Lab Facilities ({{ site.data.facilities.size }})" data-i18n-ja="研究設備を見る ({{ site.data.facilities.size }}台)" data-i18n-zh="查看实验仪器 ({{ site.data.facilities.size }}台)">연구장비 바로가기 ({{ site.data.facilities.size }}대)</span> <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>
{% endcapture %}

{% include hero_banner.liquid
  variant="page"
  i18n_prefix="hero.research"
  label="ACE² LAB · 5대 핵심 연구분야"
  title="핵심 연구분야 및 기술 혁신"
  subtitle="2D MXene과 다차원 나노소재 합성부터 초고속 펄스광(IPL) 나노공정, 에너지 저장 소자, 가스·유연센서까지"
  subtitle_en="Pioneering ultrafast photonic nanomanufacturing, multifunctional energy storage, and flexible sensory electronics."
  badges=hero_badges
%}

<div class="ed-page ace2-tab-container is-tabbed">

  <!-- Accessible Tab Navigation -->
  <div class="ace2-tabnav" role="tablist" aria-label="Research pillar tabs">
    <button type="button" role="tab" class="ace2-tab is-active" id="tab-mxene" aria-controls="panel-mxene" aria-selected="true" tabindex="0" data-hash="mxene" data-default="true" data-aliases="2d-mxene,max-phase">
      <i class="fa-solid fa-layer-group" aria-hidden="true"></i> <span data-i18n="research.tab.p1">2D MXene 나노소재 합성</span>
    </button>
    <button type="button" role="tab" class="ace2-tab" id="tab-nanomaterials" aria-controls="panel-nanomaterials" aria-selected="false" tabindex="-1" data-hash="nanomaterials" data-aliases="functional-nanomaterials,mof,electrospinning,graphene,cnt">
      <i class="fa-solid fa-cubes" aria-hidden="true"></i> <span data-i18n="research.tab.p2">다차원 기능성 나노소재 합성</span>
    </button>
    <button type="button" role="tab" class="ace2-tab" id="tab-photonic" aria-controls="panel-photonic" aria-selected="false" tabindex="-1" data-hash="photonic" data-aliases="photonic-processing,ipl,laser">
      <i class="fa-solid fa-bolt" aria-hidden="true"></i> <span data-i18n="research.tab.p3">초고속 펄스광(IPL) 나노공정</span>
    </button>
    <button type="button" role="tab" class="ace2-tab" id="tab-energy-storage" aria-controls="panel-energy-storage" aria-selected="false" tabindex="-1" data-hash="energy-storage" data-aliases="energy,battery,supercapacitor">
      <i class="fa-solid fa-battery-three-quarters" aria-hidden="true"></i> <span data-i18n="research.tab.p4">배터리 · 슈퍼커패시터</span>
    </button>
    <button type="button" role="tab" class="ace2-tab" id="tab-sensors" aria-controls="panel-sensors" aria-selected="false" tabindex="-1" data-hash="sensors" data-aliases="flexible-sensors,devices">
      <i class="fa-solid fa-wave-square" aria-hidden="true"></i> <span data-i18n="research.tab.p5">가스센서 · 유연센서</span>
    </button>
  </div>

  <!-- Panel 1: 2D MXene Synthesis -->
  <div class="ace2-tabpanel is-active" role="tabpanel" id="panel-mxene" aria-labelledby="tab-mxene" tabindex="0">
    <article class="ed-pillar">
      <header class="ed-pillar__header">
        <span class="ed-pillar__tag" data-i18n="research.p1.kicker">핵심 연구 01 · 2D MXene 합성</span>
        <h2 class="ed-pillar__title" data-i18n="research.p1.title">2D MXene 나노소재 합성</h2>
        <p class="ed-pillar__desc" data-i18n="research.p1.lead">
          층상 MAX 상에서 2D MXene을 빠르게 합성하고 쓰임에 맞는 형태로 가공하는 공정을 연구합니다. 마이크로파로 Ti₃AlC₂의 Al 층 식각을 가속하고 식각 부산물을 정제해 Ti₃C₂Tₓ 나노시트를 얻은 뒤, 콜로이드 분산액과 자립형 필름으로 만들어 에너지 저장 소자와 센서에 적용합니다.
        </p>
      </header>

      {% include research_cover_stage.liquid
        img="/assets/img/research/cover01_mxene_synthesis_hybrid.jpg"
        alt="Concept illustration of microwave-accelerated etching of a layered MAX phase into 2D MXene nanosheets, an aqueous colloidal dispersion and a freestanding film"
        cap_i18n="research.p1.cover_cap"
        cap_ko="층상 MAX 상이 2D MXene으로 전환되는 과정을 그린 개념도입니다. 마이크로파와 식각 용액이 Al 층을 선택적으로 제거하면 결정이 아코디언처럼 벌어지고, 표면에 -O 및 -OH/-F 말단기를 지닌 나노시트로 박리됩니다. 오른쪽에는 박리된 수계 콜로이드 분산액과 유연한 자립형 필름을 배치했습니다. 상단의 정성적 곡선은 겉보기 활성화 에너지 장벽의 감소(ΔEₐ)를 나타내며, 실제 비율이나 측정값은 아닙니다."
      %}

      <div class="ed-pillar__figure-grid">
        <figure class="ed-pillar__figure">
          <div class="ed-pillar__figure-canvas">
            {% assign p1_f1_thumb = '/assets/img/publication_preview/Ahn_2026_inorgchem.jpg' | ace2_thumb_webp %}
            <picture class="ace2-pic">
              {% if p1_f1_thumb != "" %}<source srcset="{{ p1_f1_thumb | relative_url }}" type="image/webp">{% endif %}
              <img
                src="{{ '/assets/img/publication_preview/Ahn_2026_inorgchem.jpg' | relative_url }}"
                alt="Microwave-assisted etching of a MAX phase into MXene and a freestanding MXene film, reducing synthesis time from 24 hours to 30 minutes"
                loading="lazy"
                decoding="async"
                data-zoomable
              >
            </picture>
          </div>
          <figcaption class="ed-pillar__figure-caption" data-i18n-html="research.p1.fig1_cap">
            <span class="ed-pillar__fig-label">Figure 1(a).</span> 마이크로파 가속 식각으로 Ti₃AlC₂ MAX 상을 Ti₃C₂Tₓ MXene으로 전환하는 합성 공정. 24시간이 걸리던 기존 공정을 120 °C, 30분으로 단축 <a href="https://doi.org/10.1021/acs.inorgchem.6c04093" target="_blank" rel="noopener" class="ed-pillar__fig-doi">(<em>Inorg. Chem.</em>, 2026, 표지논문 선정)</a>.
          </figcaption>
        </figure>

        <figure class="ed-pillar__figure">
          <div class="ed-pillar__figure-canvas">
            {% assign p1_f2_thumb = '/assets/img/publication_preview/Lee_2026_jac.jpg' | ace2_thumb_webp %}
            <picture class="ace2-pic">
              {% if p1_f2_thumb != "" %}<source srcset="{{ p1_f2_thumb | relative_url }}" type="image/webp">{% endif %}
              <img
                src="{{ '/assets/img/publication_preview/Lee_2026_jac.jpg' | relative_url }}"
                alt="Pulsed-light treatment of moist Ti₃C₂Tₓ MXene forming a TiO₂/MXene heterostructure for methylene blue adsorption and photodegradation"
                loading="lazy"
                decoding="async"
                data-zoomable
              >
            </picture>
          </div>
          <figcaption class="ed-pillar__figure-caption" data-i18n-html="research.p1.fig2_cap">
            <span class="ed-pillar__fig-label">Figure 1(b).</span> 층간 수분의 잠열 완충과 밀리초 펄스광(IPL)을 이용해 Ti₃C₂Tₓ MXene 위에 준안정 TiO₂를 형성한 TiO₂/MXene 이종구조와 메틸렌블루 흡착·광분해 <a href="https://doi.org/10.26599/JAC.2026.9221434" target="_blank" rel="noopener" class="ed-pillar__fig-doi">(<em>J. Adv. Ceram.</em>, 2026, 표지논문 선정)</a>.
          </figcaption>
        </figure>
      </div>

      <div class="ed-pillar__grid">
        <div class="ed-pillar__topic-card">
          <h3 class="ed-pillar__topic-title"><i class="fa-solid fa-circle-dot" aria-hidden="true"></i> <span data-i18n="research.p1.t1.title">마이크로파 가속 식각 및 부산물 정제</span></h3>
          <p class="ed-pillar__topic-body" data-i18n="research.p1.t1.body">
            마이크로파 가열로 Ti₃AlC₂ MAX 상의 Al 층을 빠르게 식각해 Ti₃C₂Tₓ로 전환합니다. 식각 과정에서 생기는 부산물을 선택적으로 제거해 고결정성 MXene을 얻는 조건을 연구합니다.
          </p>
        </div>
        <div class="ed-pillar__topic-card">
          <h3 class="ed-pillar__topic-title"><i class="fa-solid fa-circle-dot" aria-hidden="true"></i> <span data-i18n="research.p1.t2.title">콜로이드 분산액과 자립형 필름</span></h3>
          <p class="ed-pillar__topic-body" data-i18n="research.p1.t2.body">
            박리한 나노시트를 수계 콜로이드로 분산하고 유연한 자립형 필름으로 조립합니다. 나노시트를 수직으로 배향해 재적층을 줄이고 이온이 드나드는 통로를 확보하는 전극 구조도 함께 연구합니다.
          </p>
        </div>
        <div class="ed-pillar__topic-card">
          <h3 class="ed-pillar__topic-title"><i class="fa-solid fa-circle-dot" aria-hidden="true"></i> <span data-i18n="research.p1.t3.title">MXene/산화물 이종구조</span></h3>
          <p class="ed-pillar__topic-body" data-i18n="research.p1.t3.body">
            MXene 표면의 산화를 제어해 준안정 또는 비정질 TiO₂를 형성하고, Ga₂O₃ 같은 산화물과 접합합니다. 이렇게 만든 이종구조를 광촉매, 의사커패시터 전극, 가스 센서에 적용합니다.
          </p>
        </div>
      </div>

      <h3 class="ed-pillar__section-title"><i class="fa-solid fa-book-bookmark" aria-hidden="true"></i> <span data-i18n="research.rep_pubs">대표 발표 논문</span></h3>
      <ul class="ed-pillar__pub-list">
        <li class="ed-pillar__pub-item">
          <span class="ed-pillar__pub-journal">Inorganic Chemistry (2026, Front Cover)</span>
          <span class="ed-pillar__pub-title">Topochemical Conversion of Ti<sub>3</sub>AlC<sub>2</sub> to Ti<sub>3</sub>C<sub>2</sub>T<sub>x</sub> MXene via Kinetically Accelerated Microwave Etching and Targeted Byproduct Purification</span>
          <a href="https://doi.org/10.1021/acs.inorgchem.6c04093" target="_blank" rel="noopener" class="ed-pillar__pub-link">
            DOI: 10.1021/acs.inorgchem.6c04093 <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
          </a>
        </li>
        <li class="ed-pillar__pub-item">
          <span class="ed-pillar__pub-journal">Journal of Advanced Ceramics (2026, Front Cover)</span>
          <span class="ed-pillar__pub-title">Kinetic Freezing of Metastable TiO<sub>2</sub> on Ti<sub>3</sub>C<sub>2</sub>T<sub>x</sub> MXene via Interlayer Latent-Heat-Buffered Photothermal Shock</span>
          <a href="https://doi.org/10.26599/JAC.2026.9221434" target="_blank" rel="noopener" class="ed-pillar__pub-link">
            DOI: 10.26599/JAC.2026.9221434 <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
          </a>
        </li>
        <li class="ed-pillar__pub-item">
          <span class="ed-pillar__pub-journal">IEEE Sensors Journal (2025)</span>
          <span class="ed-pillar__pub-title">UV-Enhanced Room-Temperature Ammonia Detection Using a Ga₂O₃/Ti₃C₂Tₓ MXene Gas Sensor</span>
          <a href="https://doi.org/10.1109/JSEN.2025.3560314" target="_blank" rel="noopener" class="ed-pillar__pub-link">
            DOI: 10.1109/JSEN.2025.3560314 <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
          </a>
        </li>
      </ul>

      <footer class="ed-pillar__footer-action">
        <a href="{{ '/facilities/#synthesis' | relative_url }}" class="ed-pillar__crosslink">
          <i class="fa-solid fa-flask" aria-hidden="true"></i> <span data-i18n="research.p1.cross_inst">핵심 장비: 마이크로파 합성 장치, 글로브박스 및 제논 플래시광(IPL) 시스템 →</span>
        </a>
        <a href="{{ '/publications/#journals' | relative_url }}" class="ed-pillar__crosslink">
          <i class="fa-solid fa-newspaper" aria-hidden="true"></i> <span data-i18n="research.p1.cross_pubs">연구성과 페이지에서 MXene 분야 논문 전체 보기 →</span>
        </a>
      </footer>
    </article>

  </div>

  <!-- Panel 2: Multidimensional Functional Nanomaterials -->
  <div class="ace2-tabpanel" role="tabpanel" id="panel-nanomaterials" aria-labelledby="tab-nanomaterials" tabindex="0" hidden>
    <article class="ed-pillar">
      <header class="ed-pillar__header">
        <span class="ed-pillar__tag" data-i18n="research.p2.kicker">핵심 연구 02 · 0D-3D 기능성 나노소재</span>
        <h2 class="ed-pillar__title" data-i18n="research.p2.title">다차원 기능성 나노소재 합성</h2>
        <p class="ed-pillar__desc" data-i18n="research.p2.lead">
          차원이 서로 다른 나노소재를 합성하고 하나의 복합 구조로 결합합니다. 금속·금속산화물 나노입자(0D), 전기방사 나노섬유와 CNT(1D), 그래핀(2D), 다공성 MOF(3D)의 조성과 기공 구조를 조절해 가스 흡착, 센서, 환경 촉매에 필요한 표면 특성을 구현합니다.
        </p>
      </header>

      {% include research_cover_stage.liquid
        img="/assets/img/research/cover02_functional_nanomaterials_hybrid.jpg"
        alt="Concept illustration of electrospun nanofibers, carbon nanotubes, graphene, metal and metal-oxide nanoparticles and porous MOF crystals joined in one 0D-3D structure"
        cap_i18n="research.p2.cover_cap"
        cap_ko="여섯 가지 핵심 나노소재를 하나의 연속된 0D-3D 구조로 엮은 개념도입니다. 왼쪽에서 전기방사한 나노섬유 매트가 중공 CNT와 얽혀 단층 그래핀 시트로 이어지고, 그 위에 금속 나노입자와 중공 구를 포함한 금속산화물 나노입자가 담지됩니다. 오른쪽에서는 규칙적인 직교 기공을 지닌 입방체·팔면체 MOF 결정이 성장합니다. 상단의 정성적 곡선은 1D·2D 지지체 표면에서 입자와 결정의 불균일 핵생성 자유에너지 장벽(ΔG*)이 낮아지는 원리를 나타내며, 실제 비율이나 측정값은 아닙니다."
      %}

      <div class="ed-pillar__figure-grid">
        <figure class="ed-pillar__figure">
          <div class="ed-pillar__figure-canvas">
            {% assign p2_f1_thumb = '/assets/img/publication_preview/Kim_2026.jpg' | ace2_thumb_webp %}
            <picture class="ace2-pic">
              {% if p2_f1_thumb != "" %}<source srcset="{{ p2_f1_thumb | relative_url }}" type="image/webp">{% endif %}
              <img
                src="{{ '/assets/img/publication_preview/Kim_2026.jpg' | relative_url }}"
                alt="Laser irradiation activating the metal-organic framework HKUST-1, with temperature profiles and thermal images of the process"
                loading="lazy"
                decoding="async"
                data-zoomable
              >
            </picture>
          </div>
          <figcaption class="ed-pillar__figure-caption" data-i18n-html="research.p2.fig1_cap">
            <span class="ed-pillar__fig-label">Figure 2(a).</span> 레이저 조사로 HKUST-1 금속-유기 골격체(MOF)를 활성화하고 기공 구조를 조절해 CO₂/CH₄ 흡착 특성을 높이는 공정 <a href="https://doi.org/10.1002/smll.202514765" target="_blank" rel="noopener" class="ed-pillar__fig-doi">(<em>Small</em>, 2026)</a>.
          </figcaption>
        </figure>

        <figure class="ed-pillar__figure">
          <div class="ed-pillar__figure-canvas">
            {% assign p2_f2_thumb = '/assets/img/publication_preview/Shanmugasundaram_2025.jpg' | ace2_thumb_webp %}
            <picture class="ace2-pic">
              {% if p2_f2_thumb != "" %}<source srcset="{{ p2_f2_thumb | relative_url }}" type="image/webp">{% endif %}
              <img
                src="{{ '/assets/img/publication_preview/Shanmugasundaram_2025.jpg' | relative_url }}"
                alt="Hollow SnO₂ nanospheres sensitized with Pd on reduced graphene oxide reacting with acetone molecules"
                loading="lazy"
                decoding="async"
                data-zoomable
              >
            </picture>
          </div>
          <figcaption class="ed-pillar__figure-caption" data-i18n-html="research.p2.fig2_cap">
            <span class="ed-pillar__fig-label">Figure 2(b).</span> 호기 중 아세톤을 감지하기 위해 환원 그래핀 산화물(rGO)과 Pd로 이중 증감한 중공 SnO₂ 나노구체 <a href="https://doi.org/10.1016/j.apsusc.2025.162959" target="_blank" rel="noopener" class="ed-pillar__fig-doi">(<em>Appl. Surf. Sci.</em>, 2025)</a>.
          </figcaption>
        </figure>
      </div>

      <div class="ed-pillar__grid">
        <div class="ed-pillar__topic-card">
          <h3 class="ed-pillar__topic-title"><i class="fa-solid fa-circle-dot" aria-hidden="true"></i> <span data-i18n="research.p2.t1.title">0D 금속·금속산화물 나노입자와 3D MOF</span></h3>
          <p class="ed-pillar__topic-body" data-i18n="research.p2.t1.body">
            Pd와 Cu–Ag 등 금속 나노입자, 중공 SnO₂·TiO₂ 나노구체, HKUST-1과 ZIF-8 같은 다공성 MOF를 합성합니다. 입자의 조성과 중공 구조, MOF의 기공을 조절해 가스 흡착량과 표면 반응성을 높입니다.
          </p>
        </div>
        <div class="ed-pillar__topic-card">
          <h3 class="ed-pillar__topic-title"><i class="fa-solid fa-circle-dot" aria-hidden="true"></i> <span data-i18n="research.p2.t2.title">1D 전기방사 섬유·CNT와 2D 그래핀</span></h3>
          <p class="ed-pillar__topic-body" data-i18n="research.p2.t2.body">
            전기방사로 만든 탄소 나노섬유와 CNT, 그래핀을 전도성 지지체로 활용합니다. 지지체 표면에 MXene이나 금속산화물 나노입자를 결합해 전극, 스트레인 센서, 촉매에 쓰이는 복합소재를 개발합니다.
          </p>
        </div>
        <div class="ed-pillar__topic-card">
          <h3 class="ed-pillar__topic-title"><i class="fa-solid fa-circle-dot" aria-hidden="true"></i> <span data-i18n="research.p2.t3.title">환경 촉매(De-NOₓ SCR) 및 적층제조 소재 내구성</span></h3>
          <p class="ed-pillar__topic-body" data-i18n="research.p2.t3.body">
          질소산화물(NOₓ)의 선택적 촉매 환원(SCR)을 위한 V₂O₅–WO₃/TiO₂ 촉매 설계, 산업용 나트륨계 탈황 흡착제 재생 공정, 그리고 3D 적층제조 합금의 in-situ 수소취화 저항성 진단 기술을 연구합니다.
        </p>
        </div>
      </div>

      <h3 class="ed-pillar__section-title"><i class="fa-solid fa-book-bookmark" aria-hidden="true"></i> <span data-i18n="research.rep_pubs">대표 발표 논문</span></h3>
      <ul class="ed-pillar__pub-list">
        <li class="ed-pillar__pub-item">
          <span class="ed-pillar__pub-journal">Small (2026)</span>
          <span class="ed-pillar__pub-title">Laser-Induced Porosity Engineering of Metal-Organic Frameworks for Enhanced CO<sub>2</sub>/CH<sub>4</sub> Adsorption Properties</span>
          <a href="https://doi.org/10.1002/smll.202514765" target="_blank" rel="noopener" class="ed-pillar__pub-link">
            DOI: 10.1002/smll.202514765 <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
          </a>
        </li>
        <li class="ed-pillar__pub-item">
          <span class="ed-pillar__pub-journal">Applied Surface Science (2025)</span>
          <span class="ed-pillar__pub-title">Dual-sensitized hollow SnO<sub>2</sub> nanospheres with rGO and Pd for highly sensitive detection of acetone in exhaled breath</span>
          <a href="https://doi.org/10.1016/j.apsusc.2025.162959" target="_blank" rel="noopener" class="ed-pillar__pub-link">
            DOI: 10.1016/j.apsusc.2025.162959 <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
          </a>
        </li>
        <li class="ed-pillar__pub-item">
          <span class="ed-pillar__pub-journal">Microporous and Mesoporous Materials (2021)</span>
          <span class="ed-pillar__pub-title">Mn-Ce oxide nanoparticles supported on nitrogen-doped reduced graphene oxide as low-temperature catalysts for selective catalytic reduction of nitrogen oxides</span>
          <a href="https://doi.org/10.1016/j.micromeso.2020.110588" target="_blank" rel="noopener" class="ed-pillar__pub-link">
            DOI: 10.1016/j.micromeso.2020.110588 <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
          </a>
        </li>
        <li class="ed-pillar__pub-item">
          <span class="ed-pillar__pub-journal">Journal of Materials Research and Technology (2026)</span>
          <span class="ed-pillar__pub-title">Hydrogen embrittlement resistance of rolled and additively manufactured SUS 316L under in-situ hydrogen charging</span>
          <a href="https://doi.org/10.1016/j.jmrt.2026.05.128" target="_blank" rel="noopener" class="ed-pillar__pub-link">
            DOI: 10.1016/j.jmrt.2026.05.128 <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
          </a>
        </li>
      </ul>

      <footer class="ed-pillar__footer-action">
        <a href="{{ '/facilities/#synthesis' | relative_url }}" class="ed-pillar__crosslink">
          <i class="fa-solid fa-flask" aria-hidden="true"></i> <span data-i18n="research.p2.cross_inst">핵심 장비: 전기방사 장치, 마이크로파 합성 장치 및 관상로 →</span>
        </a>
        <a href="{{ '/publications/#journals' | relative_url }}" class="ed-pillar__crosslink">
          <i class="fa-solid fa-newspaper" aria-hidden="true"></i> <span data-i18n="research.p2.cross_pubs">연구성과 페이지에서 나노소재 분야 논문 전체 보기 →</span>
        </a>
      </footer>
    </article>

  </div>

  <!-- Panel 3: Photonic Nanomanufacturing -->
  <div class="ace2-tabpanel" role="tabpanel" id="panel-photonic" aria-labelledby="tab-photonic" tabindex="0" hidden>
    <article class="ed-pillar">
      <header class="ed-pillar__header">
        <span class="ed-pillar__tag" data-i18n="research.p3.kicker">핵심 연구 03 · 초고속 광열 나노공정</span>
        <h2 class="ed-pillar__title" data-i18n="research.p3.title">초고속 펄스광(IPL) 나노공정</h2>
        <p class="ed-pillar__desc" data-i18n="research.p3.lead">
          기존의 고온 전기로 열처리 공정은 수 시간이 소요되며 열에 취약한 유연 고분자 기판을 손상시키고 원치 않는 상분리를 유발합니다. ACE² Lab은 상온·밀리초(ms) 단위의 나노제조 플랫폼으로서 초고속 제논 펄스광(IPL) 광열 소결과 레이저 유도 그래핀(LIG) 공정을 선도하고 있습니다.
        </p>
      </header>

      {% include research_cover_stage.liquid
        img="/assets/img/research/cover03_ipl_photonic_process_hybrid.jpg"
        alt="Concept illustration of a xenon flash sintering copper nanoparticles into a track and forming porous graphene on a polyimide film"
        cap_i18n="research.p3.cover_cap"
        cap_ko="제논 램프의 광대역 플래시가 왼쪽에서는 구리 나노입자를 소결해 배선으로 만들고, 오른쪽에서는 다공성 그래핀을 형성하는 과정을 나타낸 개념도입니다. 상단 곡선은 필름 표면이 순간적으로 가열되는 동안 폴리이미드 내부는 손상 한계보다 낮은 온도를 유지하는 공정 조건과 그 온도 차이(ΔT)를 보여 줍니다."
      %}

      <div class="ed-pillar__figure-grid">
        <figure class="ed-pillar__figure">
          <div class="ed-pillar__figure-canvas">
            {% assign p3_f1_thumb = '/assets/img/research/area2_photonic_ipl.jpg' | ace2_thumb_webp %}
            <picture class="ace2-pic">
              {% if p3_f1_thumb != "" %}<source srcset="{{ p3_f1_thumb | relative_url }}" type="image/webp">{% endif %}
              <img
                src="{{ '/assets/img/research/area2_photonic_ipl.jpg' | relative_url }}"
                alt="Millisecond flashlight annealing of PbS colloidal quantum dot solids for surface trap suppression and solar cell efficiency enhancement"
                loading="lazy"
                decoding="async"
                data-zoomable
              >
            </picture>
          </div>
          <figcaption class="ed-pillar__figure-caption" data-i18n-html="research.p3.fig1_cap">
            <span class="ed-pillar__fig-label">Figure 3(a).</span> 콜로이드 양자점(PbS CQD) 박막의 열유도 표면 트랩 억제를 위한 밀리초 플래시광 어닐링(FLA) 광열 표면 처리 <a href="https://doi.org/10.1002/smll.202400380" target="_blank" rel="noopener" class="ed-pillar__fig-doi">(<em>Small</em>, 2024, 표지논문 선정)</a>.
          </figcaption>
        </figure>

        <figure class="ed-pillar__figure">
          <div class="ed-pillar__figure-canvas">
            {% assign p3_f2_thumb = '/assets/img/research/ipl_cu_ag_sintering.png' | ace2_thumb_webp %}
            <picture class="ace2-pic">
              {% if p3_f2_thumb != "" %}<source srcset="{{ p3_f2_thumb | relative_url }}" type="image/webp">{% endif %}
              <img
                src="{{ '/assets/img/research/ipl_cu_ag_sintering.png' | relative_url }}"
                alt="Xenon flash lamp photothermal reduction and sintering of oxidation-resistant Cu-Ag hybrid conductive tracks"
                loading="lazy"
                decoding="async"
                data-zoomable
              >
            </picture>
          </div>
          <figcaption class="ed-pillar__figure-caption" data-i18n-html="research.p3.fig2_cap">
            <span class="ed-pillar__fig-label">Figure 3(b).</span> 포름산구리 및 Cu–Ag 하이브리드 나노입자의 제논 플래시 램프 광열 환원·소결을 통한 내산화성 고전도성 전극 형성 <a href="https://doi.org/10.1021/acsami.6b07826" target="_blank" rel="noopener" class="ed-pillar__fig-doi">(<em>ACS Appl. Mater. Interfaces</em>, 2016)</a>.
          </figcaption>
        </figure>
      </div>

      <div class="ed-pillar__grid">
        <div class="ed-pillar__topic-card">
          <h3 class="ed-pillar__topic-title"><i class="fa-solid fa-circle-dot" aria-hidden="true"></i> <span data-i18n="research.p3.t1.title">초고속 펄스광(IPL) 소결 및 상전이 제어</span></h3>
          <p class="ed-pillar__topic-body" data-i18n="research.p3.t1.body">
          광대역 제논 플래시 램프에서 방출되는 고에너지 밀리초 광학 펄스를 통해 선택적 광열 전환을 유도하며, 열변색 스마트 윈도우용 VO₂(B) → VO₂(M) 초고속 상전이 제어 및 유연 기판 위 내산화성 금속 배선 소결을 달성합니다.
        </p>
        </div>
        <div class="ed-pillar__topic-card">
          <h3 class="ed-pillar__topic-title"><i class="fa-solid fa-circle-dot" aria-hidden="true"></i> <span data-i18n="research.p3.t2.title">광열 표면 개질 및 결함 제어 공학</span></h3>
          <p class="ed-pillar__topic-body" data-i18n="research.p3.t2.body">
          밀리초 펄스광 표면 처리와 계면 공학을 통해 하부 기능성 박막 손상 없이 열유도 표면 트랩 준위를 치유하고 산소 공공(Oxygen vacancy) 농도를 제어하며 다공성 2D MXene/산화물 나노복합체를 구조화합니다.
        </p>
        </div>
        <div class="ed-pillar__topic-card">
          <h3 class="ed-pillar__topic-title"><i class="fa-solid fa-circle-dot" aria-hidden="true"></i> <span data-i18n="research.p3.t3.title">플래시 및 레이저 유도 그래핀 (FIG / LIG)</span></h3>
          <p class="ed-pillar__topic-body" data-i18n="research.p3.t3.body">
          폴리이미드 필름, 셀룰로오스 종이 및 인쇄 토너를 대기 중에서 마스크 없이 광열 흑연화하여 마이크로 슈퍼커패시터, 수분 유도 발전 소자 및 웨어러블 전자소자용 3차원 다공성 그래핀 전극을 직접 제작합니다.
        </p>
        </div>
      </div>

      <h3 class="ed-pillar__section-title"><i class="fa-solid fa-book-bookmark" aria-hidden="true"></i> <span data-i18n="research.rep_pubs">대표 발표 논문</span></h3>
      <ul class="ed-pillar__pub-list">
        <li class="ed-pillar__pub-item">
          <span class="ed-pillar__pub-journal">Small (2024, Front Cover)</span>
          <span class="ed-pillar__pub-title">Suppression of Thermally Induced Surface Traps in Colloidal Quantum Dot Solids via Ultrafast Pulsed Light</span>
          <a href="https://doi.org/10.1002/smll.202400380" target="_blank" rel="noopener" class="ed-pillar__pub-link">
            DOI: 10.1002/smll.202400380 <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
          </a>
        </li>
        <li class="ed-pillar__pub-item">
          <span class="ed-pillar__pub-journal">ACS Applied Electronic Materials (2023)</span>
          <span class="ed-pillar__pub-title">Highly Efficient Moisture-Induced Power Generators through Flashlight-Induced Graphitization of FeCl₃-Impregnated Cellulose Papers</span>
          <a href="https://doi.org/10.1021/acsaelm.3c00920" target="_blank" rel="noopener" class="ed-pillar__pub-link">
            DOI: 10.1021/acsaelm.3c00920 <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
          </a>
        </li>
        <li class="ed-pillar__pub-item">
          <span class="ed-pillar__pub-journal">ACS Applied Energy Materials (2023)</span>
          <span class="ed-pillar__pub-title">Exploring the Effect of Ultrafast Intensive Pulsed Light (IPL) Annealing on the Structure and Performance of Cobalt Oxide Electrodes for Supercapacitors</span>
          <a href="https://doi.org/10.1021/acsaem.3c00656" target="_blank" rel="noopener" class="ed-pillar__pub-link">
            DOI: 10.1021/acsaem.3c00656 <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
          </a>
        </li>
      </ul>

      <footer class="ed-pillar__footer-action">
        <a href="{{ '/facilities/#synthesis' | relative_url }}" class="ed-pillar__crosslink">
          <i class="fa-solid fa-bolt" aria-hidden="true"></i> <span data-i18n="research.p3.cross_inst">핵심 장비: PSTEK 제논 플래시광(IPL) 시스템, 스퍼터 코터 및 스핀 코터 →</span>
        </a>
        <a href="{{ '/publications/#journals' | relative_url }}" class="ed-pillar__crosslink">
          <i class="fa-solid fa-newspaper" aria-hidden="true"></i> <span data-i18n="research.p3.cross_pubs">연구성과 페이지에서 광열 나노공정 논문 전체 보기 →</span>
        </a>
      </footer>
    </article>

  </div>

  <!-- Panel 4: Battery & Supercapacitor -->
  <div class="ace2-tabpanel" role="tabpanel" id="panel-energy-storage" aria-labelledby="tab-energy-storage" tabindex="0" hidden>
    <article class="ed-pillar">
      <header class="ed-pillar__header">
        <span class="ed-pillar__tag" data-i18n="research.p4.kicker">핵심 연구 04 · 배터리 및 슈퍼커패시터</span>
        <h2 class="ed-pillar__title" data-i18n="research.p4.title">배터리 · 슈퍼커패시터</h2>
        <p class="ed-pillar__desc" data-i18n="research.p4.lead">
          본 연구실은 차세대 전기화학 에너지 저장 시스템을 위한 저차원 나노소재의 합리적 구조 설계와 계면 공학에 집중하고 있습니다. 빠른 이온 전달 동역학과 장기 충·방전 안정성을 갖춘 하이브리드 슈퍼커패시터와 다공성 2D MXene 이차전지 음극재를 개발합니다.
        </p>
      </header>

      {% include research_cover_stage.liquid
        img="/assets/img/research/cover04_battery_supercapacitor_hybrid.jpg"
        alt="Concept illustration of a hybrid cell pairing a lithium-storing MXene anode with a porous carbon cathode across a separator"
        cap_i18n="research.p4.cover_cap"
        cap_ko="충전 과정에서 Li⁺가 왼쪽 MXene 음극의 층간으로 삽입되고, 음이온이 오른쪽 3D 다공성 탄소 양극의 기공 벽에 흡착해 전기이중층을 형성하는 모습을 나타낸 개념도입니다. 두 전극 사이에는 다공성 분리막이, 앞쪽에는 코인셀이 놓여 있습니다. 상단의 정성적 Ragone 곡선은 중간 출력 영역에서 하이브리드 셀이 지향하는 에너지 이득(ΔE)을 보여 줍니다."
      %}

      <div class="ed-pillar__figure-grid">
        <figure class="ed-pillar__figure">
          <div class="ed-pillar__figure-canvas">
            {% assign p4_f1_thumb = '/assets/img/research/area1_energy_storage.jpg' | ace2_thumb_webp %}
            <picture class="ace2-pic">
              {% if p4_f1_thumb != "" %}<source srcset="{{ p4_f1_thumb | relative_url }}" type="image/webp">{% endif %}
              <img
                src="{{ '/assets/img/research/area1_energy_storage.jpg' | relative_url }}"
                alt="Room-temperature synthesis of Co-MOF and Ni-Co sulfide composite nanopetal arrays on Ni foam for hybrid coin-cell supercapacitors"
                loading="lazy"
                decoding="async"
                data-zoomable
              >
            </picture>
          </div>
          <figcaption class="ed-pillar__figure-caption" data-i18n-html="research.p4.fig1_cap">
            <span class="ed-pillar__fig-label">Figure 4(a).</span> 하이브리드 코인셀 슈퍼커패시터 응용을 위한 3D 니켈 폼 위 Co-MOF/Ni–Co 황화물(NCS) 복합 나노페탈 어레이의 상온 연속 합성 <a href="https://doi.org/10.1016/j.est.2024.111764" target="_blank" rel="noopener" class="ed-pillar__fig-doi">(<em>J. Energy Storage</em>, 2024)</a>.
          </figcaption>
        </figure>

        <figure class="ed-pillar__figure">
          <div class="ed-pillar__figure-canvas">
            {% assign p4_f2_thumb = '/assets/img/publication_preview/hong2024flashlight.jpg' | ace2_thumb_webp %}
            <picture class="ace2-pic">
              {% if p4_f2_thumb != "" %}<source srcset="{{ p4_f2_thumb | relative_url }}" type="image/webp">{% endif %}
              <img
                src="{{ '/assets/img/publication_preview/hong2024flashlight.jpg' | relative_url }}"
                alt="Flashlight-induced structuring of dense Ti₃C₂Tₓ MXene film into porous MXene/TiO₂ nanocomposite for Li-ion battery anodes"
                loading="lazy"
                decoding="async"
                data-zoomable
              >
            </picture>
          </div>
          <figcaption class="ed-pillar__figure-caption" data-i18n-html="research.p4.fig2_cap">
            <span class="ed-pillar__fig-label">Figure 4(b).</span> 리튬이온전지 음극 응용을 위해 재적층된 Ti₃C₂Tₓ MXene 필름을 3차원 다공성 MXene/TiO₂ 나노복합체로 순간 전환하는 제논 플래시광(IPL) 구조화 공정 <a href="https://doi.org/10.1016/j.cej.2024.149598" target="_blank" rel="noopener" class="ed-pillar__fig-doi">(<em>Chem. Eng. J.</em>, 2024)</a>.
          </figcaption>
        </figure>
      </div>

      <div class="ed-pillar__grid">
        <div class="ed-pillar__topic-card">
          <h3 class="ed-pillar__topic-title"><i class="fa-solid fa-circle-dot" aria-hidden="true"></i> <span data-i18n="research.p4.t1.title">하이브리드 슈퍼커패시터 및 구조형 전극</span></h3>
          <p class="ed-pillar__topic-body" data-i18n="research.p4.t1.body">
          금속-유기 골격체(Co-MOF) 및 전이금속 황화물(Ni–Co sulfide) 복합 나노페탈 어레이 합성과 더불어, 레이저 및 초고속 펄스광(IPL)으로 설계된 Co₃O₄·Co(OH)₂ 탄소나노섬유 전극을 통해 출력 특성 저하 없이 높은 에너지 밀도를 구현합니다.
        </p>
        </div>
        <div class="ed-pillar__topic-card">
          <h3 class="ed-pillar__topic-title"><i class="fa-solid fa-circle-dot" aria-hidden="true"></i> <span data-i18n="research.p4.t2.title">2D MXene 및 차세대 이차전지 음극재</span></h3>
          <p class="ed-pillar__topic-body" data-i18n="research.p4.t2.body">
          2차원 Ti₃C₂Tₓ 및 바나듐계 MXene의 토포케미컬 전환, 수직 배향 및 광열 다공성 구조화를 통해 나노시트 재적층(restacking)을 방지하고 리튬이온 및 전고체전지의 충·방전 부피 팽창을 완충합니다.
        </p>
        </div>
      </div>

      <h3 class="ed-pillar__section-title"><i class="fa-solid fa-book-bookmark" aria-hidden="true"></i> <span data-i18n="research.rep_pubs">대표 발표 논문</span></h3>
      <ul class="ed-pillar__pub-list">
        <li class="ed-pillar__pub-item">
          <span class="ed-pillar__pub-journal">Journal of Energy Storage (2024)</span>
          <span class="ed-pillar__pub-title">Cobalt-Based Metal-Organic Framework/Nickel-Cobalt Sulphide Composite Nanopetal Arrays for High-Performance Hybrid Coin Cell Supercapacitor</span>
          <a href="https://doi.org/10.1016/j.est.2024.111764" target="_blank" rel="noopener" class="ed-pillar__pub-link">
            DOI: 10.1016/j.est.2024.111764 <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
          </a>
        </li>
        <li class="ed-pillar__pub-item">
          <span class="ed-pillar__pub-journal">Chemical Engineering Journal (2024)</span>
          <span class="ed-pillar__pub-title">Flashlight Treatment for Instantaneous Structuring of Dense MXene Film into Porous MXene/TiO<sub>2</sub> Nanocomposite for Lithium-Ion Battery Anodes</span>
          <a href="https://doi.org/10.1016/j.cej.2024.149598" target="_blank" rel="noopener" class="ed-pillar__pub-link">
            DOI: 10.1016/j.cej.2024.149598 <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
          </a>
        </li>
        <li class="ed-pillar__pub-item">
          <span class="ed-pillar__pub-journal">ACS Applied Energy Materials (2024)</span>
          <span class="ed-pillar__pub-title">Laser-Assisted Rapid Fabrication of Cobalt Hydroxide@Carbon Fiber Composites for High-Performance, Robust Structural Supercapacitors</span>
          <a href="https://doi.org/10.1021/acsaem.4c02261" target="_blank" rel="noopener" class="ed-pillar__pub-link">
            DOI: 10.1021/acsaem.4c02261 <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
          </a>
        </li>
      </ul>

      <footer class="ed-pillar__footer-action">
        <a href="{{ '/facilities/#characterization' | relative_url }}" class="ed-pillar__crosslink">
          <i class="fa-solid fa-microscope" aria-hidden="true"></i> <span data-i18n="research.p4.cross_inst">핵심 장비: 충방전기·포텐쇼스탯, 글로브박스 및 BET 비표면적 분석기 →</span>
        </a>
        <a href="{{ '/publications/#journals' | relative_url }}" class="ed-pillar__crosslink">
          <i class="fa-solid fa-newspaper" aria-hidden="true"></i> <span data-i18n="research.p4.cross_pubs">연구성과 페이지에서 에너지 분야 논문 전체 보기 →</span>
        </a>
      </footer>
    </article>

  </div>

  <!-- Panel 5: Gas & Flexible Sensors -->
  <div class="ace2-tabpanel" role="tabpanel" id="panel-sensors" aria-labelledby="tab-sensors" tabindex="0" hidden>
    <article class="ed-pillar">
      <header class="ed-pillar__header">
        <span class="ed-pillar__tag" data-i18n="research.p5.kicker">핵심 연구 05 · 유연 센서 및 생체·환경 소자</span>
        <h2 class="ed-pillar__title" data-i18n="research.p5.title">가스센서 · 유연센서</h2>
        <p class="ed-pillar__desc" data-i18n="research.p5.lead">
          ACE² Lab은 실시간 헬스케어 생체신호 모니터링, 호기(날숨) 기반 질병 진단, 유해 환경가스 감지를 위한 유연 웨어러블 센싱 시스템을 설계합니다. 2D MXene, 레이저 유도 그래핀(LIG), 반도체 나노구조체와 머신러닝 데이터 분석을 결합하여 높은 민감도·선택성·기계적 신뢰성을 달성합니다.
        </p>
      </header>

      {% include research_cover_stage.liquid
        img="/assets/img/research/cover05_gas_flexible_sensor_hybrid.jpg"
        alt="Concept illustration of NO₂ molecules adsorbing on a graphene sensing layer with interdigitated gold electrodes on curved polyimide"
        cap_i18n="research.p5.cover_cap"
        cap_ko="휘어진 폴리이미드 필름 위에서 NO₂ 분자가 그래핀에 흡착해 전하를 주고받은 뒤 탈착하는 과정을 나타낸 개념도입니다. 서로 맞물린 한 쌍의 금 빗살전극이 그래핀의 저항 변화를 읽습니다. 상단 곡선은 가스에 노출되면 커지고 가스를 차단하면 기준선으로 회복되는 센서 응답(|ΔR|/R₀)을 보여 줍니다."
      %}

      <div class="ed-pillar__figure-grid">
        <figure class="ed-pillar__figure">
          <div class="ed-pillar__figure-canvas">
            {% assign p5_f1_thumb = '/assets/img/research/area3_flexible_sensors.jpg' | ace2_thumb_webp %}
            <picture class="ace2-pic">
              {% if p5_f1_thumb != "" %}<source srcset="{{ p5_f1_thumb | relative_url }}" type="image/webp">{% endif %}
              <img
                src="{{ '/assets/img/research/area3_flexible_sensors.jpg' | relative_url }}"
                alt="MXene-coated mulberry paper flexible tactile sensor with wireless Bluetooth communication for real-time CPR feedback"
                loading="lazy"
                decoding="async"
                data-zoomable
              >
            </picture>
          </div>
          <figcaption class="ed-pillar__figure-caption" data-i18n-html="research.p5.fig1_cap">
            <span class="ed-pillar__fig-label">Figure 5(a).</span> 실시간 심폐소생술(CPR) 압박 깊이·속도 피드백을 위해 무선 모바일 텔레메트리와 결합된 다층 MXene/한지(닥종이) 기반 유연 촉각 센서 <a href="https://doi.org/10.1002/smll.74205" target="_blank" rel="noopener" class="ed-pillar__fig-doi">(<em>Small</em>, 2026)</a>.
          </figcaption>
        </figure>

        <figure class="ed-pillar__figure">
          <div class="ed-pillar__figure-canvas">
            {% assign p5_f2_thumb = '/assets/img/publication_preview/Shanmugasundaram_2026_cej.jpg' | ace2_thumb_webp %}
            <picture class="ace2-pic">
              {% if p5_f2_thumb != "" %}<source srcset="{{ p5_f2_thumb | relative_url }}" type="image/webp">{% endif %}
              <img
                src="{{ '/assets/img/publication_preview/Shanmugasundaram_2026_cej.jpg' | relative_url }}"
                alt="Nanostructured composite electronic nose sensor array and machine learning pipeline for exhaled nitric oxide breath analysis"
                loading="lazy"
                decoding="async"
                data-zoomable
              >
            </picture>
          </div>
          <figcaption class="ed-pillar__figure-caption" data-i18n-html="research.p5.fig2_cap">
            <span class="ed-pillar__fig-label">Figure 5(b).</span> 호기 일산화질소(NO) 분석 및 호흡기 질환 진단을 위한 나노구조 복합 전자코(E-nose) 어레이 및 머신러닝 특징 추출 파이프라인 <a href="https://doi.org/10.1016/j.cej.2026.176545" target="_blank" rel="noopener" class="ed-pillar__fig-doi">(<em>Chem. Eng. J.</em>, 2026)</a>.
          </figcaption>
        </figure>
      </div>

      <div class="ed-pillar__grid">
        <div class="ed-pillar__topic-card">
          <h3 class="ed-pillar__topic-title"><i class="fa-solid fa-circle-dot" aria-hidden="true"></i> <span data-i18n="research.p5.t1.title">유연 촉각 및 호흡 헬스케어 센서</span></h3>
          <p class="ed-pillar__topic-body" data-i18n="research.p5.t1.body">
          실시간 심폐소생술(CPR) 피드백 등 광대역 압력 감지가 가능한 다층 MXene 코팅 한지 촉각 센서와, 인체 호흡을 연속 추적하는 레이저 직접 패터닝 3D 다공성 그래핀(LIG) 습도 센서를 개발합니다.
        </p>
        </div>
        <div class="ed-pillar__topic-card">
          <h3 class="ed-pillar__topic-title"><i class="fa-solid fa-circle-dot" aria-hidden="true"></i> <span data-i18n="research.p5.t2.title">인공지능(AI) 결합 나노 전자코 및 호기 진단</span></h3>
          <p class="ed-pillar__topic-body" data-i18n="research.p5.t2.body">
          InGaN/GaN 다중양자우물(MQW) 나노와이어, Ga₂O₃/Ti₃C₂Tₓ MXene 이종접합, Pd/rGO 기능화 중공 SnO₂ 나노구체를 머신러닝 알고리즘과 결합하여 sub-ppm급 NO, NO₂, NH₃ 및 아세톤 바이오마커를 고선택성으로 판별합니다.
        </p>
        </div>
        <div class="ed-pillar__topic-card">
          <h3 class="ed-pillar__topic-title"><i class="fa-solid fa-circle-dot" aria-hidden="true"></i> <span data-i18n="research.p5.t3.title">마이크로 공진기 및 나노다공성 흡착 플랫폼</span></h3>
          <p class="ed-pillar__topic-body" data-i18n="research.p5.t3.body">
          수정진동자 미세저울(QCM) 및 마이크로캔틸레버 어레이 표면에 나노다공성 금속-유기 골격체(ZIF-8, MIL-53, Cu-BDC)를 직접 기능화하여 휘발성 유기화합물(VOC), CO₂ 및 병원체 면역반응을 초고감도로 정량 감지합니다.
        </p>
        </div>
      </div>

      <h3 class="ed-pillar__section-title"><i class="fa-solid fa-book-bookmark" aria-hidden="true"></i> <span data-i18n="research.rep_pubs">대표 발표 논문</span></h3>
      <ul class="ed-pillar__pub-list">
        <li class="ed-pillar__pub-item">
          <span class="ed-pillar__pub-journal">Small (2026)</span>
          <span class="ed-pillar__pub-title">MXene‐Coated, Multi‐Layered Mulberry Paper‐Based Flexible Tactile Sensor With High Sensitivity Over a Wide Pressure Range</span>
          <a href="https://doi.org/10.1002/smll.74205" target="_blank" rel="noopener" class="ed-pillar__pub-link">
            DOI: 10.1002/smll.74205 <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
          </a>
        </li>
        <li class="ed-pillar__pub-item">
          <span class="ed-pillar__pub-journal">Chemical Engineering Journal (2026)</span>
          <span class="ed-pillar__pub-title">Nanostructured composite E-nose for selective exhaled nitric oxide detection and machine learning-assisted respiratory disease diagnosis</span>
          <a href="https://doi.org/10.1016/j.cej.2026.176545" target="_blank" rel="noopener" class="ed-pillar__pub-link">
            DOI: 10.1016/j.cej.2026.176545 <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
          </a>
        </li>
        <li class="ed-pillar__pub-item">
          <span class="ed-pillar__pub-journal">Sensors and Actuators B: Chemical (2026)</span>
          <span class="ed-pillar__pub-title">InGaN-GaN-MQW-ZnO based e-nose sensors for nitrogen dioxide detection using advanced machine learning approaches</span>
          <a href="https://doi.org/10.1016/j.snb.2025.138650" target="_blank" rel="noopener" class="ed-pillar__pub-link">
            DOI: 10.1016/j.snb.2025.138650 <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
          </a>
        </li>
        <li class="ed-pillar__pub-item">
          <span class="ed-pillar__pub-journal">ACS Applied Nano Materials (2024)</span>
          <span class="ed-pillar__pub-title">Rapid and Flexible Humidity Sensor Based on Laser-Induced Graphene for Monitoring Human Respiration</span>
          <a href="https://doi.org/10.1021/acsanm.3c05283" target="_blank" rel="noopener" class="ed-pillar__pub-link">
            DOI: 10.1021/acsanm.3c05283 <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i>
          </a>
        </li>
      </ul>

      <footer class="ed-pillar__footer-action">
        <a href="{{ '/facilities/#characterization' | relative_url }}" class="ed-pillar__crosslink">
          <i class="fa-solid fa-satellite-dish" aria-hidden="true"></i> <span data-i18n="research.p5.cross_inst">핵심 장비: 가스 센서 측정 시스템, Mini-SEM 및 Keysight 정밀 멀티미터 →</span>
        </a>
        <a href="{{ '/publications/#journals' | relative_url }}" class="ed-pillar__crosslink">
          <i class="fa-solid fa-newspaper" aria-hidden="true"></i> <span data-i18n="research.p5.cross_pubs">연구성과 페이지에서 센서 분야 논문 전체 보기 →</span>
        </a>
      </footer>
    </article>

  </div>

  <!-- Synchronous tab initializer -->
  <script src="{{ '/assets/js/ace2_tabs.js' | relative_url | bust_file_cache }}"></script>
</div>

<script src="{{ '/assets/js/image_lightbox.js' | relative_url | bust_file_cache }}" defer></script>
