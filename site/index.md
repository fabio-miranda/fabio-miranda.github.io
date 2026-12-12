---
layout: home
titleTemplate: false
description: Fabio Miranda, Assistant Professor of Computer Science at the University of Illinois Chicago. Systems and cyberinfrastructure that leverage AI to help make sense of urban data.
hero:
  name: Fabio Miranda
  photo: /images/fabio-miranda-6-large.jpg
# The plain links under the bio.
links:
  - { text: UIC profile, link: "https://cs.uic.edu/profiles/miranda-fabio/" }
  - { text: Google Scholar, link: "https://scholar.google.com/citations?user=9fR0LqAAAAAJ&hl=en" }
  - { text: DBLP, link: "https://dblp.org/pid/146/8277.html" }
  - { text: LinkedIn, link: "https://www.linkedin.com/in/fabiomarkusmiranda" }
  - { text: ResearchGate, link: "https://www.researchgate.net/profile/Fabio_Miranda13" }
  - { text: The Urban Toolkit, link: "https://urbantk.org/" }
bio:
  - I am an Assistant Professor in the Department of Computer Science at the University of Illinois Chicago, where I build systems and cyberinfrastructure that leverage AI to help scientists, planners, and communities make sense of urban data. My group develops open-source systems that bring together visualization, data management, machine learning, and large language models, so that large and heterogeneous urban data can be explored, modeled, and shared interactively. Much of this work is part of the Urban Toolkit, an ecosystem of frameworks, tools, and methods.
  - I work closely with architects, urban planners, climate scientists, occupational therapists, transportation specialists, and acoustics researchers, and our systems are used by experts in academia, industry, and government agencies. My work has been covered by The New York Times, The Economist, Univision, Architectural Digest, Curbed, FlowingData, and MIT News, among others. It has been funded by NSF, NIH, the Spencer Foundation, IDOT, and DPI, and has received the SIGMOD Best Demo Award and Best Paper Honorable Mentions at IEEE VIS and SIBGRAPI.
# The Urban Toolkit section: the toolkit on the left (its note is the page body), then one card per category,
# each joined by an arrow to that category's arc on the wheel (category: an id in urbantk.org's categories.yaml).
utk:
  name: UTK
# link: where the card's name goes; also: a second tool shown after it, with its own link; logo: the tool's logo
# (the same files as on urbantk.org), or monogram: letters shown in the category's color when it has none.
cards:
  - category: dataflow
    name: Curio
    link: https://curio.urbantk.org/
    logo: /media/curio/logo.webp
    text: A dataflow-based framework for collaborative urban visual analytics. Experts build analyses as dataflows that mix code, grammars, and interactive views, and compare what-if scenarios side by side.
  - category: grammars
    name: Autark
    link: https://autarkjs.org/
    logo: /media/autark/logo.svg
    text: A serverless toolkit for prototyping urban visual analytics systems. It loads, processes, and visualizes geospatial data entirely in the browser, with GPU computation for analyses such as shadows and sky exposure.
  - category: ai
    name: tile2net
    link: https://github.com/VIDA-NYU/tile2net
    also: { name: Sidewalk Stewards, link: "https://urbantk.org/sidewalk/" }
    monogram: t2n
    text: tile2net maps sidewalks, crosswalks, and footpaths from aerial imagery into a connected pedestrian network, and Sidewalk Stewards helps experts find and repair its topology errors.
---

<HomeUtk>

Part of my work is published and made available as part of the Urban Toolkit, an ecosystem of open-source tools, frameworks, knowledge bases, and methods designed to simplify and accelerate urban data visualization and analysis. For papers, guides, and code, check [urbantk.org](https://urbantk.org/).

</HomeUtk>

<HomeSection id="updates" title="Recent updates">
<UpdateList />
</HomeSection>

<HomeSection id="grants" title="Current & previous grants" more="/grants/" more-text="All grants">
<GrantList latest />
</HomeSection>

<HomeSection id="papers" title="Latest papers" more="/publications/" more-text="All publications">
<PaperList latest />
</HomeSection>

<HomeSection id="courses" title="Courses" more="/courses/" more-text="All courses">
<CourseList latest />
</HomeSection>
