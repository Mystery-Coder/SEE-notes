# Introduction to Software Engineering
*(Based on Ian Sommerville, "Software Engineering" - Chapter 1)*

## 1. Professional Software Development
Most software development is a professional activity where software is built for business purposes. Professional software development is distinct from hobbyist or amateur programming.

### 1.1 Key Distinctions of Professional Software
*   **Target Audience:** Built for use by people other than the developer.
*   **Team-Based:** Typically developed by collaborative teams rather than isolated individuals.
*   **Maintenance & Evolution:** Professional software is maintained and continuously modified throughout its lifecycle.
*   **Beyond Code:** Professional software consists of the executable code **plus** all associated documentation (user/system guides), libraries, support websites, and configuration files required to make the software useful.

### 1.2 Two Types of Software Products
Professional software products generally fall into two categories:

| Product Type | Control of Specification | Examples |
| :--- | :--- | :--- |
| **Generic Products** | **The Developer / Software Vendor** (Can adapt the specification if development bottlenecks occur). | Databases, word processors, mobile apps, specialized vertical tools (dental records packages, library catalogs). |
| **Customized (Bespoke) Software** | **The Customer / Client** (The developer must build strictly according to the client's specifications). | Air traffic control software, military targeting, custom embedded device controllers, business-specific workflows. |

> [!NOTE]
> **The Blurred Line (ERP Systems):** The distinction between generic and custom software is blurring. Modern systems often use a generic product base (e.g., Enterprise Resource Planning systems like SAP and Oracle) which is then heavily customized to fit an organization’s business rules.

---

## 2. Essential Attributes of Good Software
Good software must deliver the required features and performance, but it also must be maintainable, dependable, and usable. These are called **non-functional attributes**:

```mermaid
graph TD
    A["Good Software Attributes"] --> B["1. Maintainability"]
    A --> C["2. Dependability & Security"]
    A --> D["3. Efficiency"]
    A --> E["4. Acceptability"]

    style A fill:#ffebee,stroke:#c62828,stroke-width:2px
```

1.  **Maintainability:**
    *   *Core Principle:* Software must be written so it can evolve to meet the changing needs of customers.
    *   *Why:* Software change is inevitable as business and organizational environments evolve.
2.  **Dependability and Security:**
    *   *Core Principle:* Includes reliability (does it run correctly?), safety (does it avoid physical harm?), and security (does it block hackers?).
    *   *Why:* Software must not cause physical, reputational, or economic damage in the event of system failure.
3.  **Efficiency:**
    *   *Core Principle:* Software should not waste system resources (CPU cycles, memory, disk space, network bandwidth).
    *   *Why:* Promotes responsiveness, fast processing, and optimal infrastructure cost utilization.
4.  **Acceptability:**
    *   *Core Principle:* Software must be understandable, usable, and compatible with other tools the target users already use.
    *   *Why:* If users find the UI confusing or incompatible, the software will not be adopted, regardless of its features.

---

## 3. What is Software Engineering?
**Software Engineering** is an engineering discipline concerned with all aspects of software production from initial system conception through to deployment, operation, and maintenance.

### 3.1 Key Components of the Definition
*   **Engineering Discipline:** Engineers apply theories, methods, and tools selectively to solve problems under organizational, financial, and time constraints. They seek practical compromises rather than absolute perfection.
*   **All Aspects of Software Production:** Covers technical coding as well as project management, tool development, methodologies, and quality assurance.

### 3.2 Root Causes of "Software Failures"
Despite advanced methods, software projects still fail. This is typically due to two factors:
1.  **Increasing System Complexity:** As new engineering methods allow us to build larger systems, the demands scale up even faster (faster delivery, higher scale, previously "impossible" features).
2.  **Failure to Use Software Engineering Methods:** Many companies write professional code informally without adopting engineering methods (e.g., skipping validation, lack of architecture), resulting in poor reliability and high maintenance costs.

---

## 4. Software Engineering vs. Related Fields

### 4.1 Software Engineering vs. Computer Science
*   **Computer Science:** Focuses on the underlying **theories, algorithms, and mathematical fundamentals** of computation.
*   **Software Engineering:** Focuses on the **practicalities** of building and delivering reliable, economical, and useful software systems to customers.

### 4.2 Software Engineering vs. Systems Engineering
*   **Systems Engineering:** A broader discipline concerned with all aspects of developing complex, computer-based systems, including **hardware design, software design, policy design, and process engineering**.
*   **Software Engineering:** A sub-discipline of systems engineering focused specifically on the software components of the larger system.

---

## 5. Fundamental Software Process Activities
All software development models share four core activities (the **Software Process**):

1.  **Software Specification:** Customers and engineers define what the software must do and identify its operational constraints.
2.  **Software Development:** Designing the system architecture and writing the source code.
3.  **Software Validation:** Checking the software (testing, reviews) to ensure it performs correctly and meets the customer’s requirements.
4.  **Software Evolution:** Modifying the software to adapt to new requirements and market changes.

---

## 6. Key Modern Challenges in Software Engineering
Software engineers face four major technical challenges in the 21st century:

```mermaid
graph LR
    C["Modern Challenges"] --> H["1. Heterogeneity"]
    C --> B["2. Business/Social Change"]
    C --> S["3. Security & Trust"]
    C --> SC["4. Scale"]
    
    style C fill:#ffebee,stroke:#c62828,stroke-width:2px
    style H fill:#fff8e1,stroke:#f57f17,stroke-width:2px
    style B fill:#fff8e1,stroke:#f57f17,stroke-width:2px
    style S fill:#fff8e1,stroke:#f57f17,stroke-width:2px
    style SC fill:#fff8e1,stroke:#f57f17,stroke-width:2px
```

1.  **Heterogeneity:** Building software that operates reliably across distributed networks involving different hardware platforms (desktop, web, mobile, wearables) and integrating new software with older legacy systems.
2.  **Business and Social Change:** Evolving methodologies to reduce the time required to deliver value, enabling businesses to react to rapid market shifts.
3.  **Security and Trust:** Securing software systems against malicious attacks and protecting user data privacy over networks.
4.  **Scale:** Developing software that can scale from small embedded microcontrollers up to global, Internet-scale cloud systems serving billions of requests.


<div class="page-break"></div>

# Requirements Validation and Change Management
*(Based on Ian Sommerville, "Software Engineering" - Chapter 4)*

Requirements errors discovered late in software development or after deployment cause massive rework costs because the design, implementation, documentation, and test suites must all be modified and retested.

---

## 1. Requirements Validation
**Requirements validation** is the process of checking that the written requirements define the system the customer *actually* wants.

### 1.1 The 5 Essential Requirements Validation Checks
During validation, every requirement in the SRS document must undergo five checks:

```mermaid
graph TD
    SRS["SRS Document"] --> Val["1. Validity Checks\n(Does it reflect current user needs?)"]
    SRS --> Con["2. Consistency Checks\n(Are there contradictory constraints?)"]
    SRS --> Comp["3. Completeness Checks\n(Are all functions & constraints included?)"]
    SRS --> Real["4. Realism Checks\n(Can it be built within budget & schedule?)"]
    SRS --> Ver["5. Verifiability Checks\n(Can an objective test case be written?)"]

    style SRS fill:#ffebee,stroke:#c62828,stroke-width:2px
    style Ver fill:#e8f5e9,stroke:#4caf50,stroke-width:2px
```

1.  **Validity Checks:** Verifies that the system functions reflect real user needs (which may have shifted since initial elicitation).
2.  **Consistency Checks:** Ensures no two requirements state contradictory operational rules or constraints.
3.  **Completeness Checks:** Verifies that all system services, operational constraints, and edge cases specified by stakeholders are included.
4.  **Realism Checks:** Uses technical and financial knowledge to ensure the system can actually be built within the proposed technology stack, budget, and deadline.
5.  **Verifiability Checks:** Ensures requirements are written so that test engineers can devise objective, pass/fail test cases to prove compliance.

### 1.2 The 3 Requirements Validation Techniques
*   **Requirements Reviews:** Formal inspections where a joint team of customers and developers systematically read the SRS document line-by-line to detect errors, omissions, and ambiguities.
*   **Prototyping:** Building executable UI/system models and allowing end-users to experiment with them to confirm if expectations match implementation.
*   **Test-Case Generation:** Writing validation tests from the requirements document *before* coding starts. If a requirement is difficult or impossible to write a test case for, it indicates the requirement is vague or poorly specified and must be rewritten.

---

## 2. Requirements Evolution and Change

### 2.1 "Wicked" Problems and Requirements Drift
Large software systems address **"wicked" problems**—problems so complex they cannot be fully defined up-front. 

```mermaid
graph LR
    P1["Initial Understanding of Problem"] --> R1["Initial Requirements"]
    R1 --> P2["Changed Understanding of Problem"]
    P2 --> R2["Changed Requirements"]
    
    style P1 fill:#fff3e0,stroke:#ff9800,stroke-width:2px
    style R2 fill:#e8f5e9,stroke:#4caf50,stroke-width:2px
```

As development progresses, stakeholders' understanding of the problem deepens, causing requirements to evolve continuously throughout the software lifecycle.

### 2.2 Enduring vs. Volatile Requirements

| Requirement Type | Definition | Example |
| :--- | :--- | :--- |
| **Enduring Requirements** | Core, stable requirements derived from the fundamental, slow-to-change domain activities of an organization. | In a hospital system, patient registration and prescribing medications. |
| **Volatile Requirements** | Highly dynamic requirements that change frequently based on supporting business workflows, government policies, or hardware upgrades. | Specific tax rate calculation formulas or changing multi-factor authentication card policies. |

---

## 3. Requirements Management Planning
Requirements management establishes formal procedures to track evolving requirements and assess change impacts.

### 3.1 Four Decisions in RM Planning
1.  **Requirements Identification:** Assigning a unique identifier (e.g., `REQ-SYS-104`) to every single requirement for cross-referencing.
2.  **Change Management Process:** Defining the formal sequence of activities required to approve or reject a change proposal.
3.  **Traceability Policies:** Defining links between dependent requirements, and between requirements and design/code modules.
4.  **Tool Support:** Selecting software tools (e.g., IBM DOORS, Jira) to store requirements, automate traceability analysis via Natural Language Processing (NLP), and track change requests.

---

## 4. The 3-Stage Requirements Change Management Process
After the requirements document is baseline-approved, all change requests must follow a strict 3-stage process:

```mermaid
graph TD
    Prob["Identified Problem / Change Proposal"] --> Stage1["1. Problem Analysis & Change Specification\n(Analyze proposal validity; feed back to requestor)"]
    Stage1 --> Stage2["2. Change Analysis & Costing\n(Assess impact via traceability & estimate cost)"]
    Stage2 --> Dec{"Proceed with Change?"}
    Dec -->|Yes| Stage3["3. Change Implementation\n(Update SRS document, design, and code)"]
    Dec -->|No| Reject["Reject / Withdraw Request"]

    style Prob fill:#fff3e0,stroke:#ff9800,stroke-width:2px
    style Stage3 fill:#e8f5e9,stroke:#4caf50,stroke-width:2px
    style Reject fill:#ffebee,stroke:#c62828,stroke-width:2px
```

1.  **Problem Analysis and Change Specification:** The change request is evaluated to verify it is valid. If vague, it is returned to the requestor for clarification or withdrawal.
2.  **Change Analysis and Costing:** Traceability records are used to calculate the cost and ripple-effect modifications required in the SRS, design, and source code. Management decides whether the business benefits outweigh implementation costs.
3.  **Change Implementation:** The SRS document is modified first in a modular fashion, followed by software design and code updates.

> [!CAUTION]
> **Emergency Change Hazard:** When an urgent fix is needed, developers are often tempted to change the code first and update the SRS document later. This almost always leads to the SRS and implementation drifting out of sync. Emergency code fixes **must** have their SRS specifications updated immediately after deployment.


<div class="page-break"></div>

# Software Engineering Diversity and Ethics
*(Based on Ian Sommerville, "Software Engineering" - Chapter 1)*

## 1. Software Engineering Diversity
There are no universal software engineering methods or tools suitable for all systems and organizations. Software engineering is highly diverse, and the specific approach used depends on the type of application, the organization, and the development team.

### 1.1 The Eight Types of Software Applications
Most software systems fall into one of these eight application categories:

| Application Type | Description | Examples |
| :--- | :--- | :--- |
| **1. Stand-Alone Applications** | Local systems running on a PC or mobile app that include all functionality and do not require network connectivity. | Office suites, CAD programs, photo editors, local note-taking apps. |
| **2. Interactive Transaction-Based** | Remote execution systems accessed via web browser or mobile client, usually storing and updating large data sets. | E-commerce sites, cloud email, photo-sharing services, online banking portals. |
| **3. Embedded Control Systems** | Software installed in read-only memory (ROM) to manage and control physical hardware devices. (Numerically the most common). | Anti-lock brakes (ABS), microwave oven controllers, mobile phone firmware. |
| **4. Batch Processing Systems** | Business systems designed to process large quantities of inputs in batches to generate outputs, running automatically without user interaction. | Payroll systems, monthly utility billing, bank statement generation. |
| **5. Entertainment Systems** | Software built for personal recreation, where user interaction quality and responsiveness are the primary attributes. | Video games, console systems, interactive multimedia programs. |
| **6. Modeling and Simulation** | Computationally intensive software designed by scientists and engineers to model physical or scientific phenomena. | Weather forecasting models, nuclear simulation software, flight simulators. |
| **7. Data Collection and Analysis** | Systems that collect sensor data from hostile/remote environments and send it to database systems for big-data cloud analytics. | Seismic activity sensors, engine health monitoring telemetry packages. |
| **8. Systems of Systems** | Large-scale enterprise integrations composed of multiple independent software systems (generic ERPs + legacy tools). | National healthcare records integration, comprehensive airport management systems. |

> [!TIP]
> **Blurred Boundaries:** System categories often overlap. A mobile game utilizes *entertainment* design but is constrained by *embedded* platform limits. A business travel portal uses *interactive* interfaces for submissions but processes payouts using *batch processing*.

---

## 2. Four Software Engineering Fundamentals
Despite the diversity of applications, four fundamental engineering principles apply to **all** software systems:

```mermaid
graph TD
    Fund["Software Engineering Fundamentals"] --> Process["1. Managed Process"]
    Fund --> Depend["2. Dependability & Performance"]
    Fund --> Req["3. Specification Management"]
    Fund --> Reuse["4. Resource Reuse"]

    style Fund fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
```

1.  **Managed Development Process:**
    *   The project must be developed using a planned, understood process. The organization must define what is produced, by whom, and when.
2.  **Dependability and Performance:**
    *   The software must run reliably without failures, be secure against attack, operate safely, and use hardware resources efficiently.
3.  **Requirements Specification Management:**
    *   Developers must understand what the software is expected to do, managing customer expectations while delivering within budget and schedule.
4.  **Resource Reuse:**
    *   Developers should maximize efficiency by reusing existing software libraries, frameworks, or open-source components rather than writing new code from scratch.

---

## 3. Internet Software Engineering
The rise of web browsers, SaaS (Software as a Service), and cloud computing has dramatically altered how business applications are constructed.

### 3.1 Key Impacts of Web-Based Delivery
*   **Centralized Deployment:** Deploying software on a central web server (or cloud) instead of individual client PCs reduces installation costs and makes updates instantaneous.
*   **Cost Savings:** Using standard web browsers as client user interfaces reduces the high costs associated with custom UI development.
*   **Cloud Computing:** Transitioning to sharing large computer clusters ("the cloud") where customers pay based on usage or access software for free in exchange for viewing ads.

### 3.2 Dominant Software Engineering Practices for Web Systems
1.  **Software Reuse:** Systems are assembled from pre-existing frameworks and components rather than coded from scratch.
2.  **Incremental Delivery:** It is impractical to lock down all requirements up-front; instead, web systems are developed and deployed in small, frequent cycles.
3.  **Service-Oriented Architecture:** Assembling systems out of independent, web-accessible services.
4.  **Rich Client Technologies:** Using browser frameworks (AJAX, HTML5) to build responsive, application-like user interfaces.

---

## 4. Professional Responsibility and Ethics
Software engineering is performed within a social and legal framework. Professional responsibility demands behaving in an honest and morally responsible way.

### 4.1 Four Key Areas of Professional Responsibility
*   **Confidentiality:** Respect the confidentiality of clients and employers even without a signed non-disclosure agreement (NDA).
*   **Competence:** Do not misrepresent your level of skill or accept work that falls outside your technical expertise.
*   **Intellectual Property Rights:** Be aware of copyright, patent, and trademark laws. Protect the IP of your employer and respect the IP of others (e.g., open-source licenses).
*   **Computer Misuse:** Never use your skills to access, modify, or disrupt other people's systems without authorization (no hacking, spreading malware, or wasting company computing resources).

### 4.2 ACM/IEEE Joint Code of Ethics (The 8 Principles)
The Association for Computing Machinery (ACM) and the Institute of Electrical and Electronics Engineers (IEEE) jointly developed a Code of Ethics and Professional Practice. It establishes that software engineers must commit to making software design, development, testing, and maintenance a beneficial and respected profession. 

In accordance with their commitment to the health, safety, and welfare of the public, software engineers must adhere to the following **Eight Principles**:

```mermaid
graph TD
    Code["ACM/IEEE Code of Ethics"] --> P1["1. PUBLIC"]
    Code --> P2["2. CLIENT & EMPLOYER"]
    Code --> P3["3. PRODUCT"]
    Code --> P4["4. JUDGMENT"]
    Code --> P5["5. MANAGEMENT"]
    Code --> P6["6. PROFESSION"]
    Code --> P7["7. COLLEAGUES"]
    Code --> P8["8. SELF"]

    style Code fill:#e1f5fe,stroke:#0288d1,stroke-width:2px
```

1.  **1. PUBLIC:**
    *   *Rule:* Software engineers shall act consistently with the public interest.
    *   *Obligations:* This is the overriding principle. Engineers must approve software only if they have a well-founded belief that it is safe, meets specifications, passes tests, and does not diminish quality of life, privacy, or harm the environment.
2.  **2. CLIENT AND EMPLOYER:**
    *   *Rule:* Software engineers shall act in a manner that is in the best interests of their client and employer, consistent with the public interest.
    *   *Obligations:* Provide service in areas of their competence, maintain confidentiality of business information, avoid using illegal or unlicensed software, and ensure that any conflicts of interest are declared.
3.  **3. PRODUCT:**
    *   *Rule:* Software engineers shall ensure that their products and related modifications meet the highest professional standards possible.
    *   *Obligations:* Strive for high quality, acceptable cost, and a reasonable schedule. Ensure that goals and objectives are clear and realistic, and verify that system testing, debugging, and validation are thorough.
4.  **4. JUDGMENT:**
    *   *Rule:* Software engineers shall maintain integrity and independence in their professional judgment.
    *   *Obligations:* Temper all technical judgments by the need to support and maintain public safety and welfare. Do not engage in deceptive financial practices, refuse to participate in bribery, and disclose conflicts of interest.
5.  **5. MANAGEMENT:**
    *   *Rule:* Software engineering managers and leaders shall subscribe to and promote an ethical approach to the management of software development and maintenance.
    *   *Obligations:* Ensure managers commit to good project management practices, ensure developers are informed of standards, provide fair remuneration, and do not punish employees who raise ethical concerns (protect whistleblowers).
6.  **6. PROFESSION:**
    *   *Rule:* Software engineers shall advance the integrity and reputation of the profession consistent with the public interest.
    *   *Obligations:* Help the public understand software engineering, participate in professional organizations, support other members in following the code, and report any violations of the code.
7.  **7. COLLEAGUES:**
    *   *Rule:* Software engineers shall be fair to and supportive of their colleagues.
    *   *Obligations:* Assist colleagues in professional development, credit others' work fairly, review others' work in an objective and constructive manner, and give a fair hearing to the opinions and concerns of colleagues.
8.  **8. SELF:**
    *   *Rule:* Software engineers shall participate in lifelong learning regarding the practice of their profession and shall promote an ethical approach to the practice of the profession.
    *   *Obligations:* Keep technical skills up to date, improve ability to create high-quality and reliable software, and produce accurate, honest documentation.

---

## 5. Common Ethical Dilemmas in Software Projects
Tricky exam questions often ask how an engineer should resolve these standard ethical situations:

1.  **Senior Management Disagreement:**
    *   *Dilemma:* Management plans to take an action you disagree with in principle (e.g., locking in a sub-par technology).
    *   *Resolution:* Argue your case objectively within the company. If it violates safety or legality, resignation in protest may be required.
2.  **Reporting Project Issues:**
    *   *Dilemma:* You suspect a project is failing, but warning management early might be an overreaction.
    *   *Resolution:* Maintain transparency. Report concerns as soon as data indicates a trend, rather than waiting until it is too late to fix.
3.  **Whistleblowing on Safety-Critical validation:**
    *   *Dilemma:* An employer cuts corners, falsifying safety test records to meet a delivery deadline.
    *   *Resolution:* The public interest (safety) overrides client/employer interest. You must exhaust internal escalation channels first, but if ignored, publicizing the risk (whistleblowing) is ethically justified.
4.  **Military & Weapons Systems Development:**
    *   *Dilemma:* Personal moral opposition to military or nuclear weapons development.
    *   *Resolution:* Inform employers of your views before accepting employment. Employers should not force or pressure employees to work on systems that violate their personal ethics.


<div class="page-break"></div>

# Software Engineering Case Studies
*(Based on Ian Sommerville, "Software Engineering" - Chapter 1)*

To illustrate software engineering concepts (such as safety, dependability, requirements engineering, reuse, and design), the textbook uses four distinct case studies representing different system types.

---

## 1. Embedded System: Insulin Pump Control System
An insulin pump is a safety-critical, software-controlled medical system that simulates the operation of a human pancreas. It monitors blood sugar levels and delivers a controlled dose of insulin to patients suffering from diabetes.

### 1.1 Medical Context & System Logic
*   **The Problem (Diabetes):** The pancreas fails to produce sufficient insulin. Insulin is needed to metabolize glucose (sugar) in the blood.
*   **Risks of Failure:**
    *   *Too much insulin (Low Blood Glucose / Hypoglycemia):* Short-term brain malfunctioning, unconsciousness, coma, or death.
    *   *Too little insulin (High Blood Glucose / Hyperglycemia):* Long-term damage to eyes, kidneys, and heart.
*   **Operation:** A microsensor measures electrical conductivity in the blood (which is proportional to blood glucose). The controller analyzes the reading, computes the required insulin dose (accounting for the time of the last injection), and sends pulses to the pump (1 pulse = 1 unit of insulin) to deliver it via a needle.

### 1.2 System Architecture & Activity Model
Here is the hardware architecture and activity flow of the insulin pump system:

![Insulin Pump Architecture and Activity Model](images/insulin.png)

*   **Essential High-Level Requirements:**
    1.  **Availability:** The system must always be available to deliver insulin when required.
    2.  **Reliability:** The system must perform reliably and deliver the precise, correct dose of insulin needed to counteract the current blood sugar level.

---

## 2. Information System: Mentcare (Mental Health Care System)
Mentcare is a medical information system that manages patient databases, consultations, and treatments for patients with mental health conditions who attend clinics regularly.

### 2.1 Key Design & Deployment Features
*   **Offline/Disconnected Capabilities:** Clinics are held in remote community centers or local practices without secure networks. Mentcare runs on laptops, allowing clinicians to download local copies of patient records, work disconnected, and synchronize updates back to the centralized database when secure access is restored.
*   **Care Management & History Summaries:** Allows doctors to quickly understand a patient's history, previous diagnoses, and prescriptions, even if meeting them for the first time.
*   **Patient Monitoring & Alerts:** Automatically monitors records to issue warnings (e.g., if a patient misses a critical follow-up, or to track compulsory safety checks required by law for sectioned patients).
*   **Administrative Reporting:** Generates monthly management reports (numbers treated, drugs prescribed, and costs) for health authority managers.

### 2.2 System Organization & Constraints

```mermaid
graph TD
    Client1["Mentcare Laptop Client (Clinic)"] <--> |Network / Sync| Server["Mentcare Server"]
    Client2["Mentcare Laptop Client (Home Visit)"] <--> |Network / Sync| Server
    Client3["Mentcare Web Client (Hospital)"] <--> |Secure Network| Server
    Server <--> Database[("Centralized Patient Database")]

    style Server fill:#ffebee,stroke:#c62828,stroke-width:2px
    style Database fill:#bbdefb,stroke:#0d47a1,stroke-width:2px
```

*   **The Privacy vs. Availability Conflict:**
    *   *Privacy:* Easiest to maintain when there is only **one centralized copy** of the data.
    *   *Availability:* Requires keeping **multiple local copies** of patient records on clinical laptops, which increases the risk of data leakage if a laptop is lost or stolen.
*   **Strict Legislative Frameworks:** The system must comply with data protection acts (privacy) and mental health laws (detaining/sectioning patients who pose a danger to themselves or others). The system must log all decisions for judicial review.

---

## 3. Sensor-Based Data Collection: Wilderness Weather Station
To monitor climate change in remote, uninhabited wilderness areas, the government deploys hundreds of self-contained weather stations. These stations collect temperature, barometric pressure, rainfall, sunshine, and wind speed/direction.

### 3.1 Sub-System Architecture

```mermaid
graph TD
    WS["Weather Station System"] -->|"Aggregated Weather Data"| DM["Data Management & Archiving"]
    DM -->|"Historical Data Retrieval"| Forecasting["Weather Forecasting Systems"]
    Maint["Station Maintenance System"] -->|"Software Updates / Remote Control"| WS
    WS -->|"System Health & Fault Reports"| Maint

    style WS fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
    style DM fill:#e1f5fe,stroke:#0288d1,stroke-width:2px
    style Maint fill:#fff8e1,stroke:#f57f17,stroke-width:2px
```

*   **1. Weather Station System:** Collects weather parameters locally, aggregates readings to compress data, and transmits it via satellite.
*   **2. Data Management and Archiving System:** Collects data from all active stations, processes it, and stores it in an archive database for forecasting models.
*   **3. Station Maintenance System:** Monitors weather station health (battery levels, hardware faults) and pushes remote software updates.

### 3.2 Key Non-Data Engineering Challenges
Because the stations are deployed in hostile, remote areas with narrow satellite bandwidth, the software is complex:
*   **Power Management:** Must run entirely on batteries charged by solar/wind. The software must shut down generators in extreme storms to prevent wind damage.
*   **Fault Reporting & Reconfiguration:** Must detect instrument failures automatically and swap to redundant backup sensors.
*   **Data Aggregation:** Collects readings every minute (e.g., temperature) but aggregates them into hourly or daily summaries to conserve narrow satellite bandwidth.

---

## 4. Support Environment: iLearn Digital Learning Environment
iLearn is a distributed, service-oriented framework designed for school students (ages 3 to 18) that embeds various educational, administrative, and communication tools.

### 4.1 System Architecture & Services
iLearn operates entirely on a **Service-Oriented Architecture (SOA)**, where all components are accessed as web services:

```mermaid
graph TD
    UI["Browser User Interface (iLearn App)"] --> Config["Configuration Services"]
    UI --> AppMgt["Application Management"]
    
    subgraph Services
        Config --> Utility["Utility Services\n- Authentication\n- User Storage\n- Search\n- Logging/Monitoring"]
        AppMgt --> AppServices["Application Services\n- Email / Messaging\n- Video Conferencing\n- Spreadsheets\n- Virtual Learning (VLE)\n- History Archives"]
    end

    style UI fill:#eceff1,stroke:#37474f,stroke-width:2px
    style Utility fill:#f1f8e9,stroke:#558b2f,stroke-width:2px
    style AppServices fill:#e1f5fe,stroke:#0288d1,stroke-width:2px
```

1.  **Utility Services:** Application-independent systems developed specifically for iLearn (e.g., authentication, database search, user storage, system logging).
2.  **Application Services:** Specific educational tools (conferencing, spreadsheets, virtual learning environments for homework, historical archives). Often external resources freely available online or purchased.
3.  **Configuration Services:** Adapts the iLearn layout based on the student's age and controls permissions (what can be shared between students, teachers, and parents).

### 4.2 Two Levels of Service Integration
*   **Integrated Services:** Expose an API (Application Programming Interface), enabling direct service-to-service communication. For example, a single login to the iLearn *Authentication Service* grants access to all other integrated tools without reauthenticating.
*   **Independent Services:** Accessed directly through a web browser with no API connection. They act in isolation; sharing data requires manual copy-pasting, and users must log in to each tool separately.


<div class="page-break"></div>

# Software Process Models
*(Based on Ian Sommerville, "Software Engineering" - Chapter 2)*

A **software process** is a structured set of activities that leads to the production of a software system. Because there are many different types of software systems, there is **no universal software process**. 

---

## 1. Fundamentals of Software Processes

### 1.1 Core Process Description Elements
When describing a software process, we must look beyond the activities themselves and define:
*   **Products (Deliverables):** The tangible outcomes of an activity (e.g., a software architecture document, test plan, or executable code).
*   **Roles:** The responsibilities of the people involved in the process (e.g., project manager, system architect, programmer, quality assurance tester).
*   **Preconditions & Postconditions:** Conditions that must be true before and after an activity is executed (e.g., *Precondition:* Requirements document approved by client. *Postcondition:* UML system models reviewed and signed off).

### 1.2 Plan-Driven vs. Agile Processes
*   **Plan-Driven Processes:** All process activities are planned in advance, and progress is measured against this static plan. (Best for critical, large systems where coordination is vital).
*   **Agile Processes:** Planning is incremental, continuous, and evolutionary. The process adapts dynamically to changing customer or product requirements. (Best for business applications and software products).

---

## 2. The Waterfall Model (Software Life Cycle)
The Waterfall model was the first published SDLC model, derived from traditional hardware engineering processes. It is a strictly **plan-driven process** that structures development into sequential, distinct phases.

![The Waterfall Model](images/waterfall.png)

### 2.1 The Five Waterfall Phases
1.  **Requirements Analysis and Definition:** Establishing system services, constraints, and goals through consultation with users, resulting in a finalized system specification document.
2.  **System and Software Design:** Allocating requirements to hardware or software systems and establishing the overall system architecture, identifying fundamental software abstractions and relationships.
3.  **Implementation and Unit Testing:** Realizing the software design as a set of programs or code units, verifying that each unit meets its internal specification.
4.  **Integration and System Testing:** Integrating individual code units and testing the system as a whole to ensure it meets requirements before delivery to the customer.
5.  **Operation and Maintenance:** Installing the system in production. Maintenance involves fixing undiscovered bugs, improving performance, and evolving the system as new requirements arise.

### 2.2 Critical Reality: Linear Flow vs. Feedback Loops
*   **In Theory:** One phase must completely finish and be signed off before the next phase begins.
*   **In Practice:** Software stages overlap and feed back information to each other (e.g., coding reveals design errors, design reveals requirements inconsistencies). 
*   **Requirements Freezing:** Because changes are expensive under a linear model, developers and customers often prematurely "freeze" requirements. This leads to systems that do not meet the users' actual needs or designs that rely on sloppy "hacks" to work around frozen constraints.

### 2.3 Suitability: When to use the Waterfall Model?
1.  **Embedded Systems:** Software interfacing with rigid, physical hardware systems.
2.  **Critical Systems:** Safety-critical or security-critical software (e.g., aerospace, medical devices) where thorough, documentable safety analyses must be completed up-front.
3.  **Large Multi-Partner Engineering Systems:** Projects developed by multiple companies where clear interface specifications are required to allow independent subsystem development.

### 2.4 Variant: Formal System Development
*   A mathematical model of the specification is created and refined using mathematical transformations into executable code (e.g., using the **B-Method**).
*   Used for extreme safety-critical systems to construct a mathematically provable security or safety case. It is rarely used elsewhere due to the high cost of mathematical specification.

---

## 3. Incremental Development
Incremental development interleaves the activities of specification, development, and validation. The system is built as a series of versions (increments), with each version adding functionality to the previous one.

![Incremental Development](images/incremental.png)

### 3.1 Plan-Driven vs. Agile Incremental Development
*   **Plan-driven:** The system increments are planned out and scheduled in advance.
*   **Agile:** Early increments are planned, but later increments are defined dynamically based on development progress and customer feedback.

### 3.2 Advantages & Disadvantages of Incremental Development

| Advantages | Disadvantages |
| :--- | :--- |
| **Reduced Cost of Requirements Changes:** The amount of rework on specifications and documentation is significantly less than in the Waterfall model. | **Process is Invisible:** Managers cannot easily measure progress through physical documentation because creating detailed specs for every rapid build is not cost-effective. |
| **Easier Customer Feedback:** Customers find it easier to evaluate operational software demonstrations than to review complex design specifications. | **System Structure Degradation:** Continuous modifications lead to "messy" code and poor software architecture. Adding new features becomes progressively harder unless regular **refactoring** is done. |
| **Early Delivery of Value:** Customers can start using and benefiting from the core system increments early in the lifecycle. | **Scale Incompatibility:** Large, complex systems require a stable, planned architecture developed up-front, making pure incrementalism difficult for multi-team projects. |

---

## 4. Integration and Configuration (Reuse-Oriented SE)
Reuse-oriented software engineering relies on composing systems using pre-existing, reusable software components or off-the-shelf application systems.

![Reuse-Oriented Software Engineering](images/reuse-oriented.png)

### 4.1 Three Types of Reusable Components
1.  **Stand-Alone Application Systems (COTS):** Off-the-shelf software packages configured for a new environment (e.g., ERP systems like SAP).
2.  **Object Collections/Packages:** Component libraries integrated within a framework (e.g., Java Spring).
3.  **Web Services:** Independent services accessed over the Internet via web protocols.

### 4.2 The Five Stages of Reuse-Oriented Development
1.  **Requirements Specification:** Outlining the essential system requirements and desired features.
2.  **Software Discovery and Evaluation:** Searching for and evaluating reusable components to see if they meet the core requirements.
3.  **Requirements Refinement:** Modifying the requirements to align with the capabilities of the discovered components. If a compromise is impossible, developers search for alternative components.
4.  **Application System Configuration:** Configuring the selected off-the-shelf software systems for production.
5.  **Component Adaptation and Integration:** Modifying components, developing custom "glue code" for new features, and integrating them into the system.

### 4.3 Trade-offs of Reuse-Oriented SE
*   **Pros:** Reduces code development effort, lowers project costs and risks, and enables much faster delivery.
*   **Cons:** Inevitable compromises must be made on requirements (the software dictates the business process, rather than the business dictating the software). Control over long-term evolution is lost, as upgrades depend on external component vendors.

---

## 5. Universal & Hybrid Process Models

### 5.1 Barry Boehm’s Spiral Model
*   **Risk-Driven Process:** Rather than a linear sequence of activities, the process is modeled as a spiral. 
*   Each loop in the spiral represents a phase of the project (innermost = feasibility, next = requirements, next = design, etc.).
*   It combines change avoidance with change tolerance by incorporating explicit risk assessment and risk management activities in every loop.

### 5.2 Rational Unified Process (RUP)
RUP is a flexible, universal process model that can be customized to resemble any of the generic SDLC models. It is described from three perspectives:
1.  **Dynamic Perspective (Phases over time):**
    *   *Inception:* Establish the business case.
    *   *Elaboration:* Develop system architecture and requirements.
    *   *Construction:* Implement and code the software.
    *   *Transition:* Deploy the system to the customer environment.
2.  **Static Perspective (Process Activities):** Shows the workflows (e.g., modeling, analysis, design).
3.  **Practice Perspective:** Suggests good industry practices (e.g., develop iteratively, manage requirements, visually model systems).

---

## 6. Software Development Tools (CASE)
Software development tools are programs designed to support process activities by automating repetitive tasks and organizing information.
*   **Examples:** Requirements management tools, design editors, refactoring tools, compilers, debuggers, bug trackers, and system builders.
*   **Interactive Development Environments (IDEs):** Combine these individual tools into a single, integrated framework (e.g., Eclipse, VS Code) allowing tools to communicate and operate seamlessly.


<div class="page-break"></div>

# Process Activities
*(Based on Ian Sommerville, "Software Engineering" - Chapter 2)*

Real software processes are interleaved sequences of technical, collaborative, and managerial activities designed to specify, design, implement, and test a software system.

---

## 1. Software Specification (Requirements Engineering)
**Requirements Engineering** is the process of understanding and defining what services are required from the system and identifying operational/development constraints.

```mermaid
graph TD
    Feas["1. Feasibility Study\n(Cheap financial/technical check)"] --> Elicit["2. Elicitation & Analysis\n(Derive requirements via discussions)"]
    Elicit --> Spec["3. Requirements Specification\n(Translate into formal document)"]
    Spec --> Valid["4. Requirements Validation\n(Check for realism, consistency, completeness)"]
    Valid --> |Errors Found| Elicit
    Valid --> |Approved| Doc["Requirements Document"]

    style Feas fill:#fff3e0,stroke:#ff9800,stroke-width:2px
    style Doc fill:#e8f5e9,stroke:#4caf50,stroke-width:2px
```

### 1.1 The Four Stages of Requirements Engineering
1.  **Feasibility Study:** A short-term, low-cost study conducted before launching the project to assess if the software is technically and financially realistic and if a market/need actually exists.
2.  **Requirements Elicitation and Analysis:** Deriving requirements by observing existing systems, interviewing users/stakeholders, conducting task analysis, and building prototypes.
3.  **Requirements Specification:** Translating analysis notes into a formal requirements document. This includes requirements at two levels:
    *   *User Requirements:* High-level, abstract statements written in natural language for the customer and end-users.
    *   *System Requirements:* Detailed functional descriptions of services and behaviors written for developers.
4.  **Requirements Validation:** Checking the requirements document for **realism**, **consistency**, and **completeness** to discover errors before design starts.

---

## 2. Software Design and Implementation
This process translates the specification into an executable system.

### 2.1 General Model of the Design Process
Designers do not achieve a final design immediately; they work in iterative stages, generating new information that constantly refines previous decisions.

![General Model of the Design Process](images/general-model.png)

### 2.2 The Four Core Design Activities
1.  **Architectural Design:** Identifying the overall structure of the system, its principal subsystems/modules, their relationships, and how they are distributed.
2.  **Database Design:** Defining system data structures and how they are represented in a database (either designing a new DB or mapping to an existing database).
3.  **Interface Design:** Specifying unambiguous interfaces between system components. Clear interfaces allow developers to work on individual components in parallel without needing to know how other components are implemented.
4.  **Component Selection and Design:** Searching for reusable components and, if unavailable, designing new custom software components.

### 2.3 Testing vs. Debugging
Programmers test code to find bugs and debug to fix them. These are two distinct processes:
*   **Testing (Defect Detection):** Running programs with simulated data to establish the **existence** of defects.
*   **Debugging (Defect Correction):** Locating and correcting the source code errors. It involves forming hypotheses about why the output is incorrect, testing those hypotheses (using code traces, print statements, or interactive debuggers), and applying fixes.

---

## 3. Software Validation (Verification & Validation)
**Verification and Validation (V&V)** demonstrates that a system conforms to its specification and meets the expectations of the customer. While V&V includes reviews and inspections, the principal technique is **testing**.

### 3.1 The Three Stages of Testing
1.  **Component (Unit) Testing:** Individual functions, classes, or modules are tested independently by the developer who wrote them. Automated frameworks like JUnit are commonly used.
2.  **System Testing:** Components are integrated to form a complete system. This phase focuses on discovering component interface problems, unexpected interactions between subsystems, functional/non-functional requirement compliance, and testing emergent properties.
3.  **Customer Testing:** The final stage before acceptance. The customer tests the system using real operational data.
    *   *Beta Testing:* For general software products, the system is released to a select group of potential customers who use it in real-world scenarios and report bugs before the official release.

### 3.2 The plan-driven V-Model
In plan-driven processes, testing is structured directly alongside the specification and design stages. This relationship is represented by the **V-Model**, showing which test plans are created during which development phases:

![Testing Phases in a Plan-driven Process (V-Model)](images/testing-phase.png)

*   **Requirements Specification** defines the **Customer Test Plan** (Customer Test validation).
*   **System Specification** defines the **System Integration Test Plan**.
*   **System Design** defines the **Sub-system Integration Test Plan**.
*   **Component Design** leads directly into **Component Coding and Testing**.

---

## 4. Software Evolution (Maintenance)
The flexibility of software is its greatest asset; modifying software code is significantly cheaper than redesigning physical hardware.

```mermaid
graph LR
    Assess["Assess Existing Systems"] --> Propose["Propose System Changes"]
    Propose --> Modify["Modify Systems"]
    Modify --> Exist["Existing Systems"]
    Exist --> Define["Define System Requirements"]
    Define --> Assess
    
    style Exist fill:#e1f5fe,stroke:#0288d1,stroke-width:2px
```

*   **Development and Maintenance Continuum:** Historically, development (creative) and maintenance (dull) were treated as separate phases. Today, this distinction is irrelevant. Very few systems are written entirely from scratch. 
*   It is more realistic to view software engineering as a continuous **evolutionary process** where systems are modified repeatedly throughout their lifetime to meet changing customer needs and regulatory environments.


<div class="page-break"></div>

# Coping with Change and Process Improvement
*(Based on Ian Sommerville, "Software Engineering" - Chapter 2)*

Changes are inevitable in software projects due to business shifts, competition, and new technologies. Change increases project cost because it requires **rework** (redoing requirements analysis, design, coding, and testing).

---

## 1. Strategies for Coping with Change
To minimize the costs of rework, software processes utilize two primary strategies:

1.  **Change Anticipation:** The process includes activities designed to predict and resolve changes *before* major development begins. (e.g., prototyping to clarify requirements early).
2.  **Change Tolerance:** The process and architecture are designed so that modifications can be made easily at low cost. (e.g., incremental development where changes are confined to future or isolated increments).

---

## 2. System Prototyping (Change Anticipation)
A **prototype** is an early, simplified version of a software system used to demonstrate concepts, explore design alternatives, and uncover requirements errors.

### 2.1 The Prototype Development Process
A structured prototyping lifecycle ensures that objectives are clear and cost-managed:

![Prototype Development Process](images/prototype.png)

1.  **Establish Prototype Objectives:** Define what the prototype is testing (e.g., UI usability, database performance, or concept validation). *The same prototype cannot satisfy all goals.*
2.  **Define Prototype Functionality:** Decide what to leave out to save time and money.
3.  **Develop Prototype:** Implement the system rapidly.
4.  **Evaluate Prototype:** Collect feedback from users and stakeholders.

### 2.2 What to Leave Out of a Prototype?
To keep prototyping fast and inexpensive, developers should:
*   Relax non-functional requirements (e.g., tolerate slower response times, high memory usage).
*   Ignore edge-case error handling and security policies.
*   Reduce standards of code reliability and program quality.

### 2.3 Evaluation Challenges
*   **Atypical Testers:** Test users may not represent the final end-users.
*   **Behavior Adaptation:** If a prototype is slow, users will adjust their behavior to avoid slow features. When given the faster final system, they will use it differently, exposing new requirements gaps.
*   **Throwaway Prototypes:** Prototypes should be discarded after evaluation, not modified into the final system, because their code structure is weak, undocumented, and lacks proper error checks.

---

## 3. Incremental Delivery (Change Tolerance)
While *incremental development* builds the system in pieces internally, **incremental delivery** actually deploys completed increments into the customer's live operational environment.

### 3.1 The Incremental Delivery Process
The customer prioritizes services from most to least critical. Increments are developed and delivered based on these priorities:

![Incremental Delivery Process](images/incremental-delivery.png)

1.  **Define Outline Requirements:** Gather high-level needs.
2.  **Assign Requirements to Increments:** Map high-priority items to early builds.
3.  **Design System Architecture:** Establish a stable framework first.
4.  **Develop, Validate, & Integrate Increment:** Requirements for the *current* increment are frozen during its active build phase.
5.  **Deploy Increment:** Release it to the customer for live usage.

### 3.2 Advantages & Problems of Incremental Delivery

| Advantages | Problems |
| :--- | :--- |
| **Real-Use Prototyping:** Customers gain real operational experience, which informs requirements for later increments with no throwaway code. | **Replacing Legacy Systems:** Users who are accustomed to a complete legacy system will resist using an incomplete new system. Parallel operations are hard due to different DB structures. |
| **Early Value Realization:** Customers do not have to wait for the entire software suite to deploy to gain business value from the core features. | **Common Facilities Dilemma:** Because requirements are defined incrementally, it is difficult to identify common utility components (e.g., shared auth) needed by all subsystems up-front. |
| **Regression Safety:** High-priority services are delivered in early increments and integrated repeatedly, meaning they receive the most testing. | **Contractual Mismatches:** Traditional procurement contracts require complete specifications up-front. Incremental delivery requires flexible contracts, which bureaucratic organizations find difficult. |

---

## 4. Software Process Improvement
Process improvement enhances product quality, reduces costs, and accelerates delivery by understanding and refining existing processes.

### 4.1 The Process Improvement Cycle
Process improvement is a long-term, continuous activity:

```mermaid
graph TD
    Meas["1. Process Measurement\n(Collect baseline metrics)"] --> Anal["2. Process Analysis\n(Identify bottlenecks & map processes)"]
    Anal --> Change["3. Process Change\n(Introduce modifications)"]
    Change --> Meas

    style Meas fill:#fff3e0,stroke:#ff9800,stroke-width:2px
    style Change fill:#e8f5e9,stroke:#4caf50,stroke-width:2px
```

*   **Process Measurement:** Collects quantitative data about the process or product (e.g., defect rates, lead times) to establish a baseline.
*   **Process Analysis:** Evaluates the mapped process against characteristics like *rapidity* and *robustness* to identify weaknesses.
*   **Process Change:** Proposes and implements concrete changes (e.g., introducing Test-Driven Development or UML modeling) to address weaknesses.

---

## 5. SEI Capability Maturity Model (CMMI)
The **Capability Maturity Model Integration (CMMI)** is a plan-driven, maturity-focused approach to process improvement. It assesses an organization's software engineering capabilities across **Five Process Maturity Levels**:

```mermaid
graph TD
    L5["Level 5: Optimizing\n(Continuous process improvement based on quantitative data)"] --> L4["Level 4: Quantitatively Managed\n(Statistical control of subprocesses using metrics)"]
    L4 --> L3["Level 3: Defined\n(Organizational standardization & tailored processes)"]
    L3 --> L2["Level 2: Managed\n(Project plans, policies, resource management, monitoring)"]
    L2 --> L1["Level 1: Initial\n(Ad-hoc, chaotic, goals met but scope loosely defined)"]

    style L1 fill:#ffebee,stroke:#c62828,stroke-width:2px
    style L5 fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
```

1.  **Level 1: Initial**
    *   *Characteristics:* Processes are ad-hoc, chaotic, and disorganized. Although the core goals are met, the project scope is loosely defined and poorly communicated.
2.  **Level 2: Managed**
    *   *Characteristics:* Organizational policies govern when processes are used. Documented project plans exist. Resource management and process monitoring procedures are actively in place.
3.  **Level 3: Defined**
    *   *Characteristics:* Processes are standardized across the organization. Each project adapts its process from a central, defined set of organizational templates. Process assets and metrics are compiled for future runs.
4.  **Level 4: Quantitatively Managed**
    *   *Characteristics:* Subprocesses are controlled using statistical and quantitative methods. Process and product quality measurements are used to drive decision-making.
5.  **Level 5: Optimizing**
    *   *Characteristics:* The highest level. The organization uses quantitative trends and feedback loops to continuously improve, adapt, and refine processes to changing business goals.

> [!WARNING]
> **Overhead Constraints:** CMMI maturity assessments require high administrative overhead. It is generally impractical for small companies or pure agile teams. Consequently, CMMI is primarily used by large enterprises and defense/aerospace contractors.


<div class="page-break"></div>

# Requirements Engineering Fundamentals
*(Based on Ian Sommerville, "Software Engineering" - Chapter 4)*

**Requirements Engineering (RE)** is the process of discovering, analyzing, documenting, and validating the services a system must provide and the operational constraints under which it must run.

---

## 1. Levels of Requirements

### 1.1 User vs. System Requirements
Requirements must be specified at different levels of detail because they are read by different audiences.

| Level | Definition | Format | Target Readers |
| :--- | :--- | :--- | :--- |
| **User Requirements** | High-level statements of the services the system should provide and its constraints. | Natural language + simple diagrams. | Client managers, end-users, client engineers, contractor managers, system architects. |
| **System Requirements** | Detailed descriptions of system functions, services, and operational constraints. Defines *exactly* what is to be implemented. | Detailed functional specification, often acting as a contract. | System end-users, client engineers, system architects, software developers. |

### 1.2 Mentcare Example: Expanding User to System Requirements
*   **User Requirement:**
    *   *“The Mentcare system shall generate monthly management reports showing the cost of drugs prescribed by each clinic during that month.”*
*   **System Requirements Expansion:**
    *   *1.1* On the last working day of each month, a summary of the drugs prescribed, their cost, and the prescribing clinics shall be generated.
    *   *1.2* The system shall generate the report for printing after 17:30 on the last working day of the month.
    *   *1.3* A report shall be created for each clinic listing individual drug names, total prescriptions, doses prescribed, and total cost.
    *   *1.4* If drugs are available in different dose units (e.g., 10mg, 20mg), separate reports shall be created for each dose unit.
    *   *1.5* Access to drug cost reports shall be restricted to authorized users listed on a management access control list.

---

## 2. System Stakeholders
A **stakeholder** is any person or organization who is affected by the system in some way and has a legitimate interest in it. 

### 2.1 Mentcare System Stakeholders Example
1.  **Patients:** Whose medical records and treatment histories are stored in the system.
2.  **Doctors:** Who assess patients, prescribe medication, and review care histories.
3.  **Nurses:** Who schedule clinics and administer treatments.
4.  **Medical Receptionists:** Who coordinate patient appointments.
5.  **IT Staff:** Responsible for system installation, database synchronization, and maintenance.
6.  **Medical Ethics Manager:** Ensures the system complies with patient care ethical standards.
7.  **Health Care Managers:** Who run reports to evaluate clinic performance against government targets.
8.  **Medical Records Staff:** Responsible for long-term database preservation and compliance audits.

---

## 3. Functional Requirements
**Functional requirements** define the specific services, behaviors, and reactions the system must exhibit in response to inputs. They also define what the system **should not** do.

### 3.1 Key Requirements Properties
*   **Completeness:** The requirements must specify **all** services and information needed by the user.
*   **Consistency:** Requirements must not contain contradictions or conflicting statements.
*   *Note:* In practice, achieving 100% completeness and consistency is impossible for large, complex systems due to conflicting stakeholder needs and communication errors.

### 3.2 The Danger of Ambiguity (Imprecision)
Ambiguous requirements allow developers to take implementation shortcuts, which might result in software that does not meet the customer's expectations.
*   *Ambiguous Statement:* *"A user shall be able to search the appointments lists for all clinics."*
*   *Developer Interpretation:* The user must select a specific clinic first, and then the system searches only that clinic's list (easier to implement).
*   *Customer Intention:* The user enters a patient's name, and the system automatically searches all clinics simultaneously (more useful since patients often show up at the wrong clinic).

---

## 4. Domain Requirements
**Domain requirements** are derived from the application domain (e.g., physics, accounting, medicine) rather than user needs. They can define new functional requirements or impose computational constraints.
*   *Example:* A train control system must calculate braking distance based on track friction limits (a physics-domain constraint).
*   *The Pitfall:* If software engineers do not understand the operating domain, they may miss critical requirements or fail to detect conflicts with user-defined requirements.

---

## 5. Non-Functional Requirements (NFRs)
**Non-functional requirements** do not describe what the system does, but constrain characteristics of the system as a whole (e.g., reliability, performance, security). Failing to meet an NFR can render the entire system useless.

### 5.1 Classification Hierarchy of Non-Functional Requirements
To draw this diagram in an exam, remember the three main branches: **Product**, **Organizational**, and **External**.

```mermaid
graph TD
    NFR["Non-Functional Requirements"] --> Prod["Product Requirements\n(Runtime behavior of software)"]
    NFR --> Org["Organizational Requirements\n(Policies & procedures)"]
    NFR --> Ext["External Requirements\n(Factors external to system)"]
    
    Prod --> P_Eff["Efficiency\n- Performance (Speed)\n- Space (Memory)"]
    Prod --> P_Dep["Dependability & Security\n- Reliability\n- Safety"]
    Prod --> P_Us["Usability"]
    
    Org --> O_Del["Development Process\n- Language\n- Standards"]
    Org --> O_Op["Operational Processes"]
    Org --> O_Env["Environmental Specs"]
    
    Ext --> E_Reg["Regulatory"]
    Ext --> E_Leg["Legislative\n- Accounting\n- Privacy/Safety"]
    Ext --> E_Eth["Ethical Principles"]

    style NFR fill:#ffebee,stroke:#c62828,stroke-width:2px
    style Prod fill:#fff8e1,stroke:#f57f17,stroke-width:2px
    style Org fill:#fff8e1,stroke:#f57f17,stroke-width:2px
    style Ext fill:#fff8e1,stroke:#f57f17,stroke-width:2px
```

### 5.2 Mentcare NFR Examples
*   **Product (Availability):** *“The Mentcare system shall be available to all clinics during normal working hours (Mon–Fri, 08:30–17:30). Downtime within normal working hours shall not exceed 5 seconds in any one day.”*
*   **Organizational (Authentication):** *“Users of the Mentcare system shall identify themselves using their health authority identity card.”*
*   **External (Legislative/Privacy):** *“The system shall implement patient privacy provisions as set out in HStan-03-2006-priv.”*

### 5.3 Goal vs. Testable Requirement
Customers often write NFRs as vague **goals** rather than measurable constraints. Goals must be rewritten into **testable requirements** so they can be verified during validation.
*   *Vague Usability Goal:* *"The system should be easy to use by medical staff and minimize errors."*
*   *Testable NFR:* *"Medical staff shall be able to use all system functions after two hours of training. After this training, the average number of errors made by experienced users shall not exceed two per hour of system use."*

### 5.4 Metrics for Specifying Non-Functional Requirements
Use these metrics to specify and quantitatively test NFR properties:

| Property | Metric Examples |
| :--- | :--- |
| **Speed** | Processed transactions/second, Event/User response time, Screen refresh time. |
| **Size** | Megabytes of memory, number of ROM chips. |
| **Ease of Use** | Training time, number of help frames. |
| **Reliability** | Mean time to failure (MTTF), Probability of unavailability, Rate of failure occurrence (ROCOF), Availability. |
| **Robustness** | Time to restart after failure, percentage of events causing failure, probability of data corruption upon failure. |
| **Portability** | Percentage of target-dependent statements, number of target systems. |

### 5.5 NFR Conflicts
Non-functional requirements often conflict with each other or with functional requirements.
*   *Example:* A security requirement dictates that all connections require a physical card reader (Organizational/Security NFR). However, a functional requirements request access from doctors' mobile smartphones which do not have card readers. The design must accommodate alternative identification methods.


<div class="page-break"></div>

# Requirements Engineering Processes and Elicitation
*(Based on Ian Sommerville, "Software Engineering" - Chapter 4)*

Requirements engineering is an iterative process where activities (elicitation, specification, and validation) are continuously interleaved.

---

## 1. The Spiral View of Requirements Engineering
Requirements engineering is best understood as a spiral process. The output of the process is the system requirements document.

![A Spiral View of the Requirements Engineering Process](images/spiral.png)

### 1.1 Progression Through the Spiral Rings
*   **Inner Rings (Early Stage):** Focus on understanding high-level business goals, feasibility studies, user requirements, and broad non-functional requirements.
*   **Outer Rings (Later Stage):** Devoted to eliciting detailed system requirements, constructing system models, and defining precise non-functional specifications.
*   **Adaptability:** The number of iterations depends on project scale, budget, and methodology (e.g., exiting early for simple projects or interleaving continuously for agile teams).

---

## 2. Requirements Elicitation and Analysis
Requirements elicitation is the process of interacting with stakeholders to discover how they work and what they need from a new system.

```mermaid
graph TD
    Disc["1. Requirements Discovery & Understanding\n(Interactions & domain analysis)"] --> Class["2. Requirements Classification & Organization\n(Group related needs into clusters)"]
    Class --> Prio["3. Requirements Prioritization & Negotiation\n(Resolve conflicts & agree on compromises)"]
    Prio --> Doc["4. Requirements Documentation\n(Draft requirements document / wiki)"]
    Doc --> |Feedback for Next Ring| Disc

    style Disc fill:#fff3e0,stroke:#ff9800,stroke-width:2px
    style Prio fill:#ffebee,stroke:#c62828,stroke-width:2px
    style Doc fill:#e8f5e9,stroke:#4caf50,stroke-width:2px
```

### 2.1 Why Elicitation is Difficult (5 Major Obstacles)
1.  **Unclear Stakeholder Expectations:** Stakeholders often find it hard to articulate what they want or make unrealistic demands due to lack of technical knowledge.
2.  **Domain Jargon:** Stakeholders use specialized, domain-specific terminology that software engineers may misunderstand.
3.  **Conflicting Requirements:** Different stakeholders have different priorities and conflicting needs.
4.  **Organizational Politics:** Requirements may be influenced by managers seeking to expand their organizational influence rather than business needs.
5.  **Dynamic Environments:** Economic, legal, and business priorities shift during the analysis process, constantly introducing new requirements.

### 2.2 Viewpoints
A **viewpoint** is a technique for collecting and organizing requirements from a group of stakeholders who share a common perspective or job role (e.g., doctor viewpoint, receptionist viewpoint, auditor viewpoint). It helps structure information and identify missing requirements.

---

## 3. Requirements Elicitation Techniques

### 3.1 Interviewing
Requirements engineers ask stakeholders questions about their current work and the proposed system.

*   **Closed Interviews:** The stakeholder answers a predefined set of structured questions.
*   **Open Interviews:** No predefined agenda. Broad topics are explored to understand informal needs.
*   *Practical Approach:* A mix of both (starting with specific questions that lead into open discussion).
*   **Interviewing Limitations:**
    *   Fails to capture **implicit domain knowledge** (stakeholders omit basic facts because "it goes without saying").
    *   Inappropriate for uncovering political/organizational power structures.
    *   Stakeholders cannot easily visualize future systems unless shown a prototype.

### 3.2 Ethnography (Observation)
Ethnography is an observational technique where an analyst **immerses** themselves in the working environment to observe day-to-day operations directly.

```mermaid
graph LR
    Ethno["Ethnographic Analysis\n(Observe actual work)"] <--> |Informs & Refines| Proto["System Prototyping\n(Build/Test UI models)"]
    
    style Ethno fill:#e1f5fe,stroke:#0288d1,stroke-width:2px
    style Proto fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
```

#### Key Strengths of Ethnography:
1.  **Discovers Implicit Requirements:** Uncovers how people *actually* work rather than how official corporate procedures say they *ought* to work.
    *   *Real-World Example:* Air Traffic Controllers (ATCs) often turn off automated conflict alerts because they issue annoying false alarms during routine flight paths, relying instead on visual awareness of adjacent controller sectors.
2.  **Discovers Cooperative Work Patterns:** Uncovers informal self-organization and awareness between team members covering for each other.

#### Limitations of Ethnography:
*   Focuses purely on present end-user actions; it **cannot identify breakthrough innovations** (e.g., Nokia used ethnography to refine feature phones based on existing habits, whereas Apple ignored current habits to revolutionize smartphones with the iPhone).
*   Ineffective for discovering broad corporate compliance or legal requirements.

---

## 4. Stories and Scenarios
Real-life examples are easier for stakeholders to evaluate than abstract specifications.

### 4.1 Stories vs. Scenarios

| Feature | Story | Scenario |
| :--- | :--- | :--- |
| **Format** | Narrative, high-level text. | Structured document with defined fields. |
| **Purpose** | Sets out the "big picture" of system usage in everyday language. | Details specific execution paths, inputs, outputs, and edge cases. |

### 4.2 The 5 Mandatory Components of a Scenario
When writing a formal scenario for an exam, ensure it contains these five sections:

1.  **Initial Assumption:** What is assumed to be true before the scenario starts (e.g., user logged in, network active).
2.  **Normal Flow of Events:** Step-by-step description of standard, successful interactions.
3.  **What Can Go Wrong (Exceptions):** Description of errors, missing assets, or hardware failures and how the system responds.
4.  **Other Concurrent Activities:** Actions happening in parallel (e.g., a moderator approving photos in real-time).
5.  **System State on Completion:** The status of the system after the scenario finishes (e.g., record marked "Awaiting Moderation").

#### KidsTakePics Scenario Example:
*   *Initial Assumption:* Teacher logged into photo site with images stored locally on a tablet.
*   *Normal Flow:* Selects photos, assigns project name, adds keywords, clicks upload. System appends username to filename and emails moderator.
*   *What Can Go Wrong:* No moderator exists $\rightarrow$ system auto-generates email to administrator to assign one and warns the user of delay. Duplicate file exists $\rightarrow$ prompts to overwrite, rename, or cancel.
*   *Final State:* Selected photos uploaded and tagged as "awaiting moderation."


<div class="page-break"></div>

# Requirements Specification and The SRS Document
*(Based on Ian Sommerville, "Software Engineering" - Chapter 4)*

**Requirements specification** is the process of formally writing down user and system requirements into a official requirements document.

---

## 1. Notations for Writing System Requirements

| Notation | Description | Advantages | Disadvantages |
| :--- | :--- | :--- | :--- |
| **Natural Language Sentences** | Requirements are written as numbered sentences in plain text. | Universal, expressive, understandable by non-technical customers. | Potentially vague, ambiguous, and easy to confuse requirements. |
| **Structured Natural Language** | Plain text written on standard forms or templates. | Imposes uniformity and prevents omissions. | Hard to specify complex mathematical computations. |
| **Graphical Notations** | Visual models (UML Use Case and Sequence diagrams) supplemented by text annotations. | Clear overview of system boundaries and actor interactions. | Requires UML literacy; can be too fine-grained for high-level specs. |
| **Mathematical Specifications** | Formal notations based on mathematical concepts (finite-state machines, set theory). | Completely unambiguous and mathematically provable. | Most customers do not understand formal math specs and refuse them as contracts. |

---

## 2. Guidelines for Natural Language Specifications
To minimize misunderstandings when using natural language:

1.  **Invent a Standard Format:** Require all requirements to follow a strict 1-2 sentence template.
2.  **Distinguish Mandatory vs. Desirable Requirements:**
    *   **Shall:** Indicates a *mandatory* requirement that the system **must** support.
    *   **Should:** Indicates a *desirable* feature that is not essential.
3.  **Highlight Key Terms:** Use bolding or typography to emphasize key entities.
4.  **Avoid Software Jargon:** Omit terms like "module", "architecture", or acronyms that confuse business clients.
5.  **Include a Rationale & Source:** Explain *why* the requirement exists and *who* proposed it so future change-impact analysis is possible.

### 2.1 Insulin Pump Natural Language Requirements Example
*   *Requirement 3.2:* **The system shall** measure the blood sugar and deliver insulin, if required, every 10 minutes. *(Rationale: Blood sugar changes are slow, so 10-minute intervals prevent over-dosing while avoiding sugar spikes.)*
*   *Requirement 3.6:* **The system shall** run a self-test routine every minute with conditions and actions defined in Table 1. *(Rationale: Discovers hardware failure immediately to alert the user.)*

---

## 3. Structured (Form-Based) Specifications
A structured specification uses standard templates (cards/forms) to eliminate natural language vagueness.

### 3.1 The 7 Mandatory Fields of a Form-Based Requirement
1.  **Function / Entity Name:** The system service being specified.
2.  **Inputs & Source:** Data inputs and where they originate (e.g., sensor, memory).
3.  **Outputs & Destination:** Data outputs and where they are sent (e.g., motor controller, display).
4.  **Requires:** Information or system entities that must be available for execution.
5.  **Action:** Step-by-step description of the computation or business logic.
6.  **Preconditions & Postconditions:** What must be true *before* execution and what becomes true *after*.
7.  **Side Effects:** Any secondary impacts on system state.

### 3.2 Structured & Tabular Specification Example (Insulin Pump Dose Calculation)

```
Function: Compute insulin dose (Safe Sugar Level)
Description: Computes dose to be delivered when measured sugar is in the safe band (3 to 7 units).
Inputs: Current sugar reading (r2), previous two readings (r0, r1). [Source: Sensor & Memory]
Outputs: CompDose - dose of insulin to deliver. [Destination: Pump Controller]
Action: If sugar is stable or falling, CompDose = 0. If sugar is increasing, CompDose = (r2 - r1)/4 rounded to nearest unit.
Requires: Two previous readings to calculate rate of change.
Precondition: Insulin reservoir contains at least the maximum allowed single dose.
Postcondition: r0 is replaced by r1; r1 is replaced by r2.
Side Effects: None.
```

#### Tabular Computation Rules:
| Condition | Action |
| :--- | :--- |
| Sugar level falling ($r2 < r1$) | `CompDose = 0` |
| Sugar level stable ($r2 = r1$) | `CompDose = 0` |
| Sugar increasing, rate of increase decreasing | `CompDose = 0` |
| Sugar increasing, rate of increase stable or increasing | `CompDose = round((r2 - r1) / 4)`. If rounded result = 0, `CompDose = MinimumDose`. |

---

## 4. UML Use Cases
**Use cases** identify discrete interactions between system users (or external systems) and system services.

### 4.1 Mentcare System Use Case Diagram
Actors are represented as stick figures, interactions as named ellipses, and association lines show connections:

![Use Cases for the Mentcare System](images/use-case.png)

### 4.2 Textual Specification of a Use Case (Setup Consultation)
*   **Actors:** Doctor (Initiator), Online Doctors (Participants).
*   **Description:** Allows two or more doctors in different offices to view the same patient record simultaneously. The initiating doctor selects online colleagues from a dropdown menu. The record displays on all screens, but **only the initiating doctor can edit it**. A text chat window is auto-created to coordinate actions.

---

## 5. The Software Requirements Document (SRS)
The **Software Requirements Specification (SRS)** is the official statement of what developers must implement.

### 5.1 The 5 Reader Groups of an SRS

```mermaid
graph TD
    SRS["Software Requirements Document (SRS)"] --> Cust["System Customers\n(Check requirements meet business needs)"]
    SRS --> Mgr["Managers\n(Plan bids & development schedule)"]
    SRS --> Dev["System Engineers\n(Understand what system to build)"]
    SRS --> Test["Test Engineers\n(Develop validation test cases)"]
    SRS --> Maint["Maintenance Engineers\n(Understand system relationships for evolution)"]

    style SRS fill:#ffebee,stroke:#c62828,stroke-width:2px
```

### 5.2 IEEE Standard SRS Document Structure
The IEEE standard provides a 10-chapter generic template for structuring complex requirements documents:

```mermaid
graph LR
    Ch1["1. Preface"] --> Ch2["2. Introduction"]
    Ch2 --> Ch3["3. Glossary"]
    Ch3 --> Ch4["4. User Requirements"]
    Ch4 --> Ch5["5. System Architecture"]
    Ch5 --> Ch6["6. System Requirements Spec"]
    Ch6 --> Ch7["7. System Models"]
    Ch7 --> Ch8["8. System Evolution"]
    Ch8 --> Ch9["9. Appendices"]
    Ch9 --> Ch10["10. Index"]

    style Ch4 fill:#fff8e1,stroke:#f57f17,stroke-width:2px
    style Ch6 fill:#fff8e1,stroke:#f57f17,stroke-width:2px
    style Ch8 fill:#e8f5e9,stroke:#4caf50,stroke-width:2px
```

1.  **Preface:** Defines expected readership and version history (rationale for changes).
2.  **Introduction:** Business rationale, high-level functions, and strategic goals.
3.  **Glossary:** Definitions of technical terms and domain jargon.
4.  **User Requirements Definition:** Natural language description of services and non-functional requirements.
5.  **System Architecture:** High-level overview showing distribution of functions across subsystems.
6.  **System Requirements Specification:** Detailed functional and non-functional specifications.
7.  **System Models:** Graphical models (object, data-flow, sequence diagrams).
8.  **System Evolution:** Explicitly documents fundamental assumptions and anticipated hardware/user changes to help future maintainers avoid restrictive architectural design decisions.
9.  **Appendices:** Hardware specs and database schema requirements.
10. **Index:** Alphabetical, diagram, and function indexes.
