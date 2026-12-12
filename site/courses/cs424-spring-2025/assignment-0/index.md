---
title: CS424 - Visualization and Visual Analytics (Spring 2025) - Assignment 0
---

### CS424 - Visualization & Visual Analytics (Spring 2025)

Instructor: Fabio Miranda

Course webpage: https://fmiranda.me/courses/cs424-spring-2025/

---

### Assignment 0: Getting Started

The goal of this assignment is to get familiar with GitHub Classroom, form your project groups, and select a dataset to be used in this course. By the end of this assignment, you will be set up to work collaboratively with your colleagues throughout the semester.

We will use GitHub to manage the deliverable. You should create a repository for your team on GitHub Classroom (see Piazza for the invitation link). Check resources below for pointers regarding GitHub and Markdown documentation.

---

### Tasks

#### Task 1: Setting up GitHub Classroom

Accept the GitHub Classroom invitation link shared on Piazza. You should create a repository for your team on GitHub Classroom. Ensure all team members are added as collaborators to the repository. If you are using Windows, you can use [Git for Windows](https://gitforwindows.org/) to access git.

[git](https://en.wikipedia.org/wiki/Git) is a version control system, designed to help developers track different versions of your code, synchronize them across different machines, and collaborate with others. Follow the instructions [here](https://git-scm.com/book/en/v2/Getting-Started-Installing-Git) to install git on your computer. [GitHub](https://github.com/) is a website that supports git as a service. [This](https://guides.github.com/activities/hello-world/) a nice tutorial on how to get started with git and GitHub.

We will provide a GitHub Classroom link for each assignment. Follow the link to create a repository. Use `git clone` to get a local copy of the newly created repository. After writing your code, you can push your modifications to the server using `git commit` followed by `git push`. For example, if your username is `uic-user`:

```
git clone git@github.com:uic-vis/assignment-0-group-name.git
touch index.html
git add README.md
git commit -am "README.md file"
git push
```

#### Task 2: Forming Groups

Form a group of up to three students. Enter your group information, including names and emails of group members, in the shared spreadsheet (link provided on Piazza).

Note: If you encounter difficulties finding a group, post on Piazza to connect with other students who are also looking for team members.

#### Task 3: Selecting a Dataset

Review the dataset options suggested below. Discuss with your group and select a dataset that aligns with your interests and goals for the course. For this task, ensure that you are comfortable working with the dataset and have a clear understanding of its type and attributes. It is up to you to ensure that you (1) have access to the dataset, (2) are reasonably comfortable working with it, and (3) understand the filtering options available when downloading it. Some of these datasets are reasonably large, so you may need to filter or preprocess them to make them manageable for your analysis. After making your selection, record it in the shared spreadsheet (see Piazza for the link).

No two groups can select the same dataset. Dataset selection will be handled on a first come, first served basis. Check if your preferred dataset has already been claimed; if so, you will need to select a different one. Groups are also free to select datasets not listed below, but these must be approved by me before they can be finalized. If your group wishes to propose a new dataset, please send me an email with the dataset details for review. When choosing a dataset, take into account its size, attributes, and overall complexity to ensure it is appropriate for the scope of the course. Some of the datasets linked below are accessible only through API calls. It is your responsibility to evaluate whether you are prepared to handle the additional complexity they may introduce during the course.

Note: If two or more groups list the same dataset in the spreadsheet, all groups except the first to select the dataset will have points deducted for failing to check for conflicts beforehand. Spreadsheet edit timestamps will be used to determine the order of selection and ensure fairness in this process.

If all of the datasets have already been selected by other groups, you will need to find a new one. Search the [Chicago Data Portal](https://data.cityofchicago.org/), [NYC Open Data](https://opendata.cityofnewyork.us/), [Analyze Boston](https://data.boston.gov/), or other data portals for more datasets. I will need to review your selection.

* [Traffic crashes - crashes](https://data.cityofchicago.org/Transportation/Traffic-Crashes-Crashes/85ca-t3if)
* [Traffic crashes - people](https://data.cityofchicago.org/Transportation/Traffic-Crashes-People/u6pd-qa9d)
* [Traffic crashes - vehicles](https://data.cityofchicago.org/Transportation/Traffic-Crashes-Vehicles/68nd-jvt3)
* [Towed vehicles](https://data.cityofchicago.org/Transportation/Towed-Vehicles/ygr5-vcbg)
* [Red light camera violations](https://data.cityofchicago.org/Transportation/Red-Light-Camera-Violations/spqx-js37)
* [Speed camera violations](https://data.cityofchicago.org/Transportation/Speed-Camera-Violations/hhkd-xvj4)
* [Chicago traffic tracker estimates](https://data.cityofchicago.org/Transportation/Chicago-Traffic-Tracker-Congestion-Estimates-by-Se/n4j6-wkkf)
* [Chicago crimes](https://data.cityofchicago.org/Public-Safety/Crimes-2001-to-Present/ijzp-q8t2)
* [CDPH environmental records](https://data.cityofchicago.org/Environment-Sustainable-Development/CDPH-Environmental-Records-Lookup-Table/a9u4-3dwb)
* [Building violations](https://data.cityofchicago.org/Buildings/Building-Violations/22u3-xenr)
* [311 service requests](https://data.cityofchicago.org/Service-Requests/311-Service-Requests/v6vf-nfxy)
* [Flooding complaints to 311](https://data.cityofchicago.org/Service-Requests/Flooding-Complaints-to-311/qrmr-m89j/about_data)
* [Income and unemployment](https://data.cityofchicago.org/Health-Human-Services/Selected-socioeconomic-indicators-by-neighborhood/i9hv-en6g/data)
* [Green roofs](https://data.cityofchicago.org/Environment-Sustainable-Development/Green-Roofs-Map/u23m-pa73)
* [Energy usage](https://data.cityofchicago.org/Environment-Sustainable-Development/Energy-Usage-2010/8yq3-m6wp)
* [Energy efficiency of buildings](https://data.cityofchicago.org/Environment-Sustainable-Development/Chicago-Energy-Benchmarking-2020-Data-Reported-in-/ydbk-8hi6)
* [Flooding measurements](https://data.cityofchicago.org/Environment-Sustainable-Development/Smart-Green-Infrastructure-Monitoring-Sensors-Hist/ggws-77ih/about_data)
* [Project Sidewalk](https://sidewalk-chicago.cs.washington.edu/api)

---

#### Deliverables

By the deadline, ensure your group repository is set up and includes a README.md file with: (1) Group member names and emails, (2) the dataset your group selected, (3) a brief explanation (~250 words) of why your group selected this dataset. Confirm your group and dataset selection are recorded in the shared spreadsheet.

---

#### Grading

This assignment will be graded on completion:
- Excellent (A): All deliverables completed on time and fully meet requirements.
- Good (B): Minor issues, such as incomplete information in the repository or spreadsheet.
- Poor (C): Significant issues or missing components.

----

#### Other resources

- [GitHub Documentation](https://docs.github.com/en/get-started)
- [Markdown Guide](https://www.markdownguide.org/getting-started/)
- [Chicago Data Portal](https://data.cityofchicago.org/)
