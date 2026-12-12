---
layout: home
title: Fabio Miranda
titleTemplate: false
description: Fabio Miranda, Assistant Professor of Computer Science at the University of Illinois Chicago. Systems and cyberinfrastructure that leverage AI to help make sense of urban data.
hero:
  name: Fabio Miranda
  photo: /images/fabio-miranda-6-large.jpg
  actions:
    - theme: alt
      text: UIC profile
      link: https://cs.uic.edu/profiles/miranda-fabio/
    - theme: alt
      text: Google Scholar
      link: https://scholar.google.com/citations?user=9fR0LqAAAAAJ&hl=en
    - theme: alt
      text: DBLP
      link: https://dblp.org/pid/146/8277.html
    - theme: alt
      text: LinkedIn
      link: https://www.linkedin.com/in/fabiomarkusmiranda
    - theme: alt
      text: ResearchGate
      link: https://www.researchgate.net/profile/Fabio_Miranda13
    - theme: alt
      text: The Urban Toolkit
      link: https://urbantk.org/
bio:
  - I am an Assistant Professor in the Department of Computer Science at the University of Illinois Chicago, where I build systems and cyberinfrastructure that leverage AI to help scientists, planners, and communities make sense of urban data. My group develops open-source systems that bring together visualization, data management, machine learning, and large language models, so that large and heterogeneous urban data can be explored, modeled, and shared interactively. Much of this work is part of the Urban Toolkit, an ecosystem of frameworks, tools, and methods.
  - I work closely with architects, urban planners, climate scientists, occupational therapists, transportation specialists, and acoustics researchers, and our systems are used by experts in academia, industry, and government agencies. My work has been covered by The New York Times, The Economist, Univision, Architectural Digest, Curbed, FlowingData, and MIT News, among others. It has been funded by NSF, NIH, the Spencer Foundation, IDOT, and DPI, and has received the SIGMOD Best Demo Award and Best Paper Honorable Mentions at IEEE VIS and SIBGRAPI.
# The Urban Toolkit section's three cards: the toolkit (its note is the page body), then two of its tools.
utk:
  kicker: The ecosystem
  name: UTK
  links:
    - { text: Website, link: "https://urbantk.org/" }
    - { text: Papers, link: "https://urbantk.org/papers/" }
    - { text: Code, link: "https://github.com/urban-toolkit" }
tools:
  - kicker: One of its tools
    name: Curio
    text: A dataflow-based framework for collaborative urban visual analytics. Experts build analyses as dataflows that mix code, grammars, and interactive views, and compare what-if scenarios side by side.
    video: /media/curio/scenarios.mp4
    poster: /media/curio/scenarios.webp
    label: A Curio dataflow runs three what-if scenarios for Boston's Back Bay (every building at its real height, every building twice as tall, and two towers removed), draws each one's road sunlight on a 3D map, and compares them in a bar chart.
    links:
      - { text: Website, link: "https://curio.urbantk.org/" }
      - { text: Try it, link: "https://flow.urbantk.org/" }
      - { text: Code, link: "https://github.com/urban-toolkit/curio" }
  - kicker: One of its tools
    name: Autark
    text: A serverless toolkit for prototyping urban visual analytics systems. It loads, processes, and visualizes geospatial data entirely in the browser, with GPU computation for analyses such as shadows and sky exposure.
    video: /media/autark/shadows.mp4
    poster: /media/autark/shadows.webp
    label: Autark's Shadow Profiler computes the summer solstice shadows of every building in Manhattan on the GPU, in the browser, then zooms into the streets beside Central Park, shaded by how long each spot stays in shadow.
    links:
      - { text: Website, link: "https://autarkjs.org/" }
      - { text: Examples, link: "https://autarkjs.org/gallery/" }
      - { text: Code, link: "https://github.com/urban-toolkit/autark" }
---

<HomeUtk>

Part of my work is published and made available as part of the Urban Toolkit, an ecosystem of open-source tools, frameworks, knowledge bases, and methods designed to simplify and accelerate urban data visualization and analysis. For papers, guides, and code, check [urbantk.org](https://urbantk.org/).

</HomeUtk>

<HomeSection id="updates" title="Recent updates">
<UpdateList />
</HomeSection>

<HomeSection id="papers" title="Latest papers" more="/publications/" more-text="All publications">
<PaperList latest />
</HomeSection>

<HomeSection id="grants" title="Current & previous grants" more="/grants/" more-text="Grants">
<GrantList />
</HomeSection>

<HomeSection id="courses" title="Courses" more="/courses/" more-text="All courses">
<CourseList latest />
</HomeSection>
