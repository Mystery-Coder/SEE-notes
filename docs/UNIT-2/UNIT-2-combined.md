# System Modeling and Context Models

_(Based on Ian Sommerville, "Software Engineering" - Chapter 5)_

**System modeling** is the process of developing abstract graphical models of a software system, where each model presents a distinct perspective or view of the system.

---

## 1. System Modeling Fundamentals

### 1.1 Model Abstraction vs. Alternative Representation

> [!IMPORTANT]
> **Tricky Exam Question:** _"Is a system model a complete representation of a software system?"_
>
> **Answer: NO.** A system model is an **abstraction**, not a complete representation.
>
> - **Abstraction:** Deliberately simplifies a system by leaving out minor details to highlight salient characteristics (e.g., PowerPoint slides summarizing a textbook).
> - **Alternative Representation:** Retains _all_ original information without omitting detail (e.g., translating a textbook from English to Italian).

### 1.2 The Four System Perspectives

When modeling a software system, engineers use four different perspectives:

| Perspective        | Focus                                                                                   | Common UML Diagram                   |
| :----------------- | :-------------------------------------------------------------------------------------- | :----------------------------------- |
| **1. External**    | Models the context or environment in which the system operates.                         | Context Diagrams, Activity Diagrams  |
| **2. Interaction** | Models interactions between a system and its environment, or between system components. | Use Case Diagrams, Sequence Diagrams |
| **3. Structural**  | Models the static organization of system components or data structures.                 | Class Diagrams, Component Diagrams   |
| **4. Behavioral**  | Models the dynamic behavior of the system and how it responds to events.                | State Diagrams, Activity Diagrams    |

### 1.3 Three Ways Graphical Models are Used

1.  **To Stimulate Discussion (Agile Modeling):** Informal, incomplete sketches used on whiteboards to discuss ideas.
2.  **To Document an Existing System:** Accurate, formal models that document specific subsystems for maintenance teams.
3.  **To Drive Code Generation (Model-Driven Engineering):** Rigorous, 100% complete models used by automated tools to generate executable source code.

### 1.4 The 5 Core UML Diagram Types

Although UML defines 13 diagram types, five essential diagrams cover most software engineering needs:

```mermaid
graph TD
    UML["5 Core UML Diagrams"] --> Act["1. Activity Diagrams\n(Process workflows & data flows)"]
    UML --> UC["2. Use Case Diagrams\n(System-environment interactions)"]
    UML --> Seq["3. Sequence Diagrams\n(Inter-component interaction over time)"]
    UML --> ClassD["4. Class Diagrams\n(Object classes & static relationships)"]
    UML --> StateD["5. State Diagrams\n(Dynamic event-driven state transitions)"]
```

---

## 2. Context Models and System Boundaries

### 2.1 Establishing System Boundaries

Determining **system boundaries** means deciding what is inside the proposed system and what remains outside in its operational environment.

- **Technical Considerations:** Shared databases, network latency, and data duplication (e.g., deciding whether Mentcare should manage its own patient demographics or fetch them from a central hospital database).
- **Non-Technical (Organizational) Factors:** Corporate politics, manager avoidance, budget inflation, or geographic site boundaries often dictate system scope regardless of pure technical elegance.

### 2.2 Mentcare System Context Model Example

A context diagram shows the target system surrounded by related external systems:

```mermaid
graph TD
    Mentcare["«system»\nMentcare System"] <--> Appt["«system»\nAppointments System"]
    Mentcare <--> Rec["«system»\nPatient Record System"]
    Mentcare <--> Adm["«system»\nHospital Admissions"]
    Mentcare <--> Presc["«system»\nPrescription System"]
    Mentcare --> Report["«system»\nManagement Reporting"]
    Mentcare --> Stat["«system»\nHC Statistics System"]
```

> [!NOTE]
> Context diagrams show system dependencies, but they **do not** show _how_ data flows or _when_ interactions happen. Business process models (Activity Diagrams) are used to show operational workflows.

---

## 3. Business Process Modeling with UML Activity Diagrams

UML Activity diagrams describe human and automated business processes.

### 3.1 Beginner's Guide: How to Draw UML Activity Diagrams in Exams

If you are new to UML, follow these 7 simple shape rules to draw any Activity Diagram in an exam:

| UML Element              | Visual Shape                                  | Meaning & Exam Rule                                                                                                                           |
| :----------------------- | :-------------------------------------------- | :-------------------------------------------------------------------------------------------------------------------------------------------- |
| **Initial Node (Start)** | Solid black circle ($\bullet$)                | Marks where the process begins. Always draw this first at the top/left.                                                                       |
| **Activity**             | Rectangle with rounded corners                | Represents an action or task (e.g., _Confirm detention decision_).                                                                            |
| **Control Flow (Arrow)** | Solid arrow ($\rightarrow$)                   | Shows the direction of flow from one activity to the next.                                                                                    |
| **Decision Diamond**     | Diamond ($\diamond$)                          | Used when the path splits based on a condition. Label outgoing arrows with **Guards** in square brackets like `[dangerous]` or `[available]`. |
| **Fork Bar**             | Thick solid bar (1 arrow in, $N$ arrows out)  | **Parallel Execution:** Splitting flow into concurrent tasks happening at the same time.                                                      |
| **Join Bar**             | Thick solid bar ($N$ arrows in, 1 or $N$ out) | **Synchronization:** Waits until ALL incoming parallel tasks finish before allowing the process to move forward.                              |
| **System Object**        | Rectangle with `«system» Name`                | Shows which software system supports that specific step (e.g., `«system» Mentcare`).                                                          |
| **Final Node (End)**     | Solid black dot inside a circle ($\odot$)     | Marks where the process terminates.                                                                                                           |

---

### 3.2 Involuntary Detention Process Example (Textbook Diagram)

Below is the official textbook process diagram for Mentcare involuntary detention:

![Process Model of Involuntary Detention](images/context-model.png)

#### Equivalent UML Activity Diagram (Textbook Flow)

#### Step-by-Step Diagram Breakdown:

1. **Start ($\bullet$):** Initiates with `Confirm Detention Decision`.
2. **First Fork Bar (`Fork1`):** Splitting into two concurrent tasks: `Inform Patient of Rights` and `Record Detention Decision` (connected to `«system» Mentcare`).
3. **First Join Bar (`Join1`):** Both tasks must complete before reaching the decision diamond (`Risk Level?`).
4. **Decision Diamond (`Risk Level?`):**
   - If `[dangerous]` $\rightarrow$ `Find Secure Place`. If `[available]` $\rightarrow$ `Transfer to Secure Hospital`, else `[not available]` $\rightarrow$ `Transfer to Police Station`.
   - If `[not dangerous]` $\rightarrow$ `Admit to Hospital` (supported by `«system» Admissions System`).
5. **Second Join Bar (`Join2`):** Merges all placement paths and splits concurrently into 3 final tasks (`Inform Social Care`, `Inform Next of Kin`, `Update Register`).
6. **Third Join Bar (`Join3`):** Synchronizes all three final activities before reaching the End Node ($\odot$).

---

## 4. Solved Practical Exam Problem

### Problem Statement

> **Exam Question (10 Marks):**
> _A University Medical Center requires an **Emergency Blood Allocation System (EBAS)**. When an emergency blood request arrives from an ICU doctor:_
>
> 1. _The EBAS checks the local blood inventory._
> 2. _If stock is available, it reserves the units and dispatches a courier._
> 3. _If stock is insufficient, it concurrently triggers two actions: (a) alerts regional blood banks to dispatch emergency supplies, and (b) notifies the on-call medical director._
> 4. _Once all emergency notifications/dispatches are complete, the system updates the central audit log._
>
> **Tasks:**
>
> 1. Draw the **System Context Diagram** for EBAS.
> 2. Draw the **UML Activity Diagram** showing the decision guards and parallel execution bars.

---

### Solution

#### Task 1: EBAS System Context Diagram

```mermaid
graph TD
    EBAS["«system»\nEmergency Blood Allocation System (EBAS)"] <--> ICU["«system»\nICU Doctor Terminal"]
    EBAS <--> Inventory["«system»\nLocal Blood Inventory DB"]
    EBAS --> Regional["«system»\nRegional Blood Bank Network"]
    EBAS --> Pager["«system»\nOn-Call Pager Service"]
    EBAS --> Audit["«system»\nCentral Audit Log"]
```

#### Task 2: EBAS UML Activity Process Diagram

```mermaid
graph TD
    Start(("●")) --> ElicitReq["Receive Emergency Blood Request\n«system» ICU Terminal"]
    ElicitReq --> CheckStock["Check Stock Levels\n«system» Local Inventory DB"]
    CheckStock --> GuardCheck{"Stock Available?"}

    %% Branch 1: Stock Available
    GuardCheck -->|"[stock >= requested]"| Reserve["Reserve Blood Units"]
    Reserve --> Dispatch["Dispatch Courier to ICU"]
    Dispatch --> Join1===

    %% Branch 2: Stock Insufficient (Parallel Fork)
    GuardCheck -->|"[stock < requested]"| ForkBar===
    ForkBar ===> AlertRegional["Alert Regional Blood Banks\n«system» Regional Network"]
    ForkBar ===> NotifyDirector["Notify On-Call Director\n«system» Pager Service"]

    AlertRegional ---> Join2===
    NotifyDirector ---> Join2===

    Join2 ===> PartDispatch["Dispatch Partial Local Stock"]
    PartDispatch --> Join1===

    %% Final Synchronization Join
    Join1 ===> LogAudit["Update Central Audit Log\n«system» Central Audit Log"]
    LogAudit --> EndNode(((End)))
```

#### Explanation of Activity Diagram Elements:

1.  **Decision Node (`GuardCheck`):** Evaluates `[stock >= requested]` vs `[stock < requested]`.
2.  **Parallel Fork Bar (`ForkBar`):** When stock is insufficient, it executes `AlertRegional` and `NotifyDirector` concurrently in parallel.
3.  **Synchronization Join Bar (`Join2`):** Waits for both the regional alert and director notification to finish before dispatching partial stock.
4.  **Final Synchronization Join Bar (`Join1`):** Merges both success and emergency branches to ensure `LogAudit` runs before process completion (`EndNode`).


<div class="page-break"></div>

# Design Patterns, Implementation Issues, and Software Reuse

_(Based on Ian Sommerville, "Software Engineering" - Chapter 7, Sections 7.2, 7.3)_

**Design patterns** represent reusable descriptions of accumulated software engineering wisdom and proven solutions to common object-oriented design problems.

---

## 1. Fundamentals of Design Patterns

### 1.1 Origin & Purpose

- **Origin:** Adapted from Christopher Alexander's building architecture patterns and formalized for software by the **"Gang of Four" (GoF: Gamma, Helm, Johnson, Vlissides - 1995)**.
- **Purpose:** Provides a shared vocabulary for developers and enables high-level concept reuse without forcing concrete implementation choices.

---

### 1.2 The Four Essential Elements of a Design Pattern (GoF)

```mermaid
graph TD
    P1["1. Pattern Name\n(Standardized concise reference)"] --> Pattern["Design Pattern Structure"]
    P2["2. Problem Description\n(Motivation & Applicability criteria)"] --> Pattern
    P3["3. Solution Description\n(Abstract template of classes & responsibilities)"] --> Pattern
    P4["4. Statement of Consequences\n(Results, trade-offs, and side effects)"] --> Pattern

    style Pattern fill:#e0f7fa,stroke:#00838f,stroke-width:2px
```

1.  **Pattern Name:** A meaningful, standardized reference to the pattern (e.g., _Observer_, _Facade_).
2.  **Problem Description:** Explains when the pattern applies, including motivation and environmental prerequisites.
3.  **Solution Description:** An abstract template defining design components, their roles, and relationships (usually modeled with UML class diagrams).
4.  **Statement of Consequences:** The results, benefits, trade-offs, and performance impacts of applying the pattern.

---

## 2. Deep-Dive: The Observer Design Pattern

### 2.1 Intent and Motivation

- **Intent:** Decouples an object maintaining state information from the various displays rendering that state.
- **Mechanism:** When the target object's state changes, all registered observer displays are automatically notified and refreshed.

```mermaid
graph LR
    Sub["Subject Data\n(A: 40, B: 25, C: 15)"] -->|Notify State Change| Obs1["Observer 1\n(Bar Chart View)"]
    Sub -->|Notify State Change| Obs2["Observer 2\n(Tabular Grid View)"]

    style Sub fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style Obs1 fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style Obs2 fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

---

### 2.2 Standard UML Class Model of the Observer Pattern

```mermaid
classDiagram
    class Subject {
        <<abstract>>
        +Attach(Observer)
        +Detach(Observer)
        +Notify()
    }

    class Observer {
        <<interface>>
        +Update()*
    }

    class ConcreteSubject {
        +getState()
        +subjectState
    }

    class ConcreteObserver {
        +Update()
        +observerState
    }

    Subject <|-- ConcreteSubject
    Observer <|-- ConcreteObserver
    Subject "1" --> "*" Observer : observers
    ConcreteObserver --> ConcreteSubject : subject
```

#### Class Roles & Responsibilities:

- **`Subject` (Abstract):** Maintains a list of registered observers and provides `Attach()` and `Detach()` methods.
- **`Notify()`:** Loops through all registered observers (`for all o in observers`) and calls `o.Update()`.
- **`ConcreteSubject`:** Holds the actual application state (`subjectState`) and provides `getState()`.
- **`Observer` (Interface):** Defines the `Update()` interface for receiving notifications.
- **`ConcreteObserver`:** Maintains a copy of the subject state (`observerState`) and updates its display whenever `Update()` is invoked.

#### Consequences & Trade-offs:

- _Advantage:_ Minimal coupling between Subject and Observers.
- _Disadvantage:_ Can cause cascading update storms or unneeded display refreshes if changes occur rapidly.

---

### 2.3 Key Examples of GoF Design Patterns

| Pattern Name  | Category   | Primary Purpose                                                                                                |
| :------------ | :--------- | :------------------------------------------------------------------------------------------------------------- |
| **Observer**  | Behavioral | Notifies multiple dependent objects automatically when one object changes state.                               |
| **Facade**    | Structural | Provides a simplified, unified high-level interface to a complex subsystem of classes.                         |
| **Iterator**  | Behavioral | Provides a standard sequential way to access elements of a collection without exposing its internal structure. |
| **Decorator** | Structural | Dynamically attaches additional responsibilities and capabilities to an object at runtime.                     |

---

## 3. Implementation Issues: Software Reuse

Modern software is built primarily by reusing existing components and frameworks rather than writing code from scratch.

### 3.1 The 4 Abstraction Levels of Software Reuse

```mermaid
graph TD
    L4["4. System Level\n(Reusing entire COTS applications & Product Lines)"] --> L3["3. Component Level\n(Reusing object collections & UI Frameworks)"]
    L3 --> L2["2. Object Level\n(Reusing library classes like JavaMail)"]
    L2 --> L1["1. Abstraction Level\n(Reusing Design & Architectural Patterns)"]

    style L4 fill:#ffebee,stroke:#c62828,stroke-width:2px
    style L3 fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style L2 fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style L1 fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

1.  **Abstraction Level:** Reusing conceptual design knowledge (Design & Architectural Patterns).
2.  **Object Level:** Directly reusing classes and methods from language libraries (e.g., `java.util`, `JavaMail`).
3.  **Component Level:** Reusing integrated collections of classes and frameworks (e.g., Spring Framework, React UI components).
4.  **System Level:** Reusing entire off-the-shelf Commercial Off-The-Shelf (COTS) software applications or enterprise product lines.

---

### 3.2 Four Core Costs of Software Reuse

1.  **Search & Assessment Cost:** Time spent evaluating reusable assets.
2.  **License Purchase Cost:** Expense of buying commercial software assets.
3.  **Adaptation & Configuration Cost:** Tailoring reusable code to match local requirements.
4.  **Integration Cost:** Resolving conflicting assumptions between external components.

---

## 4. Implementation Issues: Configuration Management (CM)

**Configuration Management (CM)** is the process of managing changes to software components to ensure coordinated, error-free team development.

### 4.1 Four Fundamental CM Activities

```mermaid
graph TD
    CM["Configuration Management"] --> VM["1. Version Management\n(Tracking revisions via Git / Subversion)"]
    CM --> SI["2. System Integration\n(Build automation via Make / Gradle)"]
    CM --> PT["3. Problem Tracking\n(Bug logging via Bugzilla / GitHub Issues)"]
    CM --> RM["4. Release Management\n(Packaging & distributing releases)"]

    style CM fill:#e0f7fa,stroke:#00838f,stroke-width:2px
```

1.  **Version Management:** Tracks component revisions and prevents developers from overwriting each other's code (e.g., Git, Subversion).
2.  **System Integration:** Automatically compiles and links specific component versions to build executable system releases (e.g., GNU Make, Gradle).
3.  **Problem Tracking:** Logs user bug reports and tracks resolution progress (e.g., Bugzilla, GitHub Issues).
4.  **Release Management:** Plans, packages, and distributes official software releases to customers.

---

## 5. Host-Target Development and Deployment

Production software is typically written on a **Host (Development Platform)** and executed on a **Target (Execution Platform)**.

### 5.1 Host vs. Target Architecture

```mermaid
graph LR
    subgraph Host ["Host Platform (Development)"]
        IDE["IDE / Editors"]
        Compilers["Compilers & Simulators"]
        CMTool["Configuration Tools"]
    end

    Host -->|"Deploy / Download"| Target

    subgraph Target ["Target Platform (Execution)"]
        OS["Operating System / JVM"]
        Runtime["Runtime Libraries"]
        Hardware["Physical Hardware / Sensors"]
    end

    style Host fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style Target fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

---

### 5.2 Three Key Target Deployment Rules

1.  **Hardware/Software Compatibility:** Components requiring specific GPU/OS architectures must deploy on matching target nodes.
2.  **Availability Redundancy:** High-availability systems deploy duplicate active components across multiple target servers for fault tolerance.
3.  **IPC Latency Co-location:** Components with heavy Inter-Process Communication (IPC) should be co-located on the same physical server to eliminate network delay.

---


<div class="page-break"></div>

# Open-Source Development and Software Licensing

_(Based on Ian Sommerville, "Software Engineering" - Chapter 7, Section 7.4)_

**Open-source development** is an approach to software engineering where the source code of a software system is published openly, inviting volunteer communities to participate in testing, debugging, and extending the software.

---

## 1. Fundamentals of Open-Source Development

### 1.1 Development Model and Core Groups

- **Origin:** Rooted in the **Free Software Foundation (FSF)**, which advocates that software source code should never be proprietary.
- **Community Model:** Uses the Internet to recruit developers worldwide. While anyone can submit bug fixes or feature requests, successful open-source projects rely on a **small core group of maintainers** who inspect and approve all code commits.
- **Major Open-Source Systems:**
  - _Operating Systems:_ Linux, Android OS.
  - _Web & Database Servers:_ Apache HTTP Server, MySQL.
  - _Development Platforms:_ Java, Eclipse IDE, Python.

---

### 1.2 Open-Source Business Models

Companies adopting open-source software generate revenue without selling code licenses by:

1.  **Selling Add-On Support & Consulting:** Offering professional installation, training, and maintenance contracts.
2.  **Hosted Cloud Services (SaaS):** Running and managing open-source systems on cloud infrastructure for enterprise clients.
3.  **Dual Licensing:** Offering a free open-source version alongside a paid commercial version with premium features.

---

## 2. Open-Source Software Licensing

> [!IMPORTANT]
> **Key Legal Concept:**
> Open source does **NOT** mean public domain or copyright-free. Source code remains legally owned by its creators, who enforce mandatory usage terms via **Open-Source Software Licenses**.

---

### 2.1 The Three Major Open-Source License Models

```mermaid
graph TD
    Lic["Open-Source License Models"] --> GPL["1. GNU General Public License (GPL)\n(Reciprocal / Copyleft)"]
    Lic --> LGPL["2. GNU Lesser General Public License (LGPL)\n(Weak Reciprocal / Library Linking)"]
    Lic --> BSD["3. BSD / MIT License\n(Non-Reciprocal / Permissive)"]

    style GPL fill:#ffebee,stroke:#c62828,stroke-width:2px
    style LGPL fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style BSD fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

| License Type                                 | Category                        | Core Terms & Restrictions                                                                                                                                        | Commercial Impact                                                                                      |
| :------------------------------------------- | :------------------------------ | :--------------------------------------------------------------------------------------------------------------------------------------------------------------- | :----------------------------------------------------------------------------------------------------- |
| **GNU General Public License (GPL)**         | **Reciprocal (Copyleft)**       | If your software includes or derives from GPL code, **your entire application must be open-sourced under GPL**.                                                  | **High Risk for Proprietary Products.** Cannot sell closed-source binary products containing GPL code. |
| **GNU Lesser General Public License (LGPL)** | **Weak Reciprocal**             | You can link proprietary applications to LGPL components without open-sourcing your code. **Only modifications to the LGPL component itself must be published.** | **Medium Risk.** Safe for linking standard dynamic libraries.                                          |
| **BSD / MIT License**                        | **Non-Reciprocal (Permissive)** | Allows incorporating code into proprietary closed-source products without releasing your source code. Requires only crediting original authors.                  | **Low Risk.** Highly popular for commercial enterprise product development.                            |

---

## 3. Six Organizational Open-Source Management Rules

According to Bayersdorfer, software development organizations using open-source software must establish 6 operational guidelines:

1.  **Component & License Tracking:** Maintain an exact repository log of all downloaded open-source components and valid copies of their active licenses.
2.  **Pre-Use License Evaluation:** Audit open-source component licenses prior to integration to ensure compliance with commercial product goals.
3.  **Evolution Pathway Roadmapping:** Monitor open-source project development roadmaps to anticipate breaking changes.
4.  **Developer License Education:** Train software engineers on license compliance risks (e.g., avoiding accidental GPL contamination).
5.  **Automated License Auditing:** Use automated code-scanning tools to detect unauthorized open-source snippet pasting in production repositories.
6.  **Active Community Participation:** Contribute fixes and financial support back to the open-source projects the organization relies upon.

---


<div class="page-break"></div>

# Interaction Models and Sequence Diagrams
*(Based on Ian Sommerville, "Software Engineering" - Chapter 5)*

**Interaction modeling** focuses on how system components interact with each other, with external systems, and with human users.

---

## 1. Fundamentals of Interaction Modeling

Modeling interaction serves three distinct software engineering purposes:
1.  **User Interaction Modeling:** Helps identify user requirements and user interface flows.
2.  **System-to-System Interaction Modeling:** Highlights communication protocols and data exchange issues between external software systems.
3.  **Component Interaction Modeling:** Helps evaluate if a proposed software architecture will deliver required performance and dependability.

### Two Complementary Approaches:
*   **Use Case Modeling:** High-level overview of interactions between a system and external agents (users/systems).
*   **Sequence Diagrams:** Detailed, temporal sequence of messages passed between actors and system objects over time.

---

## 2. Use Case Modeling

### 2.1 Use Case Elements
*   **Actors:** External entities that interact with the system. Represented as stick figures (used for both **human users** and **external automated systems**).
*   **Use Case:** A discrete unit of system functionality. Represented as an ellipse.
*   **Association Line:** Connects an actor to a use case.

### 2.2 Tabular Specification of Use Cases
A use case diagram provides an overview, but full details must be documented in a structured table.

#### Example: "Transfer Data" Use Case Specification (Mentcare)

| Field | Description |
| :--- | :--- |
| **Use Case Name** | Transfer Data |
| **Actors** | Medical Receptionist, Patient Records System (PRS) |
| **Description** | The receptionist transfers patient data from Mentcare to a central health authority PRS database (either updated contact info or treatment summary). |
| **Data** | Patient personal info, treatment summary record. |
| **Stimulus** | User command issued by the Medical Receptionist. |
| **Response** | Confirmation message displayed that PRS has been updated successfully. |
| **Comments** | The receptionist must hold security authorization to read patient records and write to the PRS. |

### 2.3 Composite Use Case Diagrams
When a single actor interacts with multiple system functions, related use cases are grouped into a **Composite Use Case Diagram**:

```mermaid
graph LR
    Actor(("Medical\nReceptionist")) --- UC1("(Register Patient)")
    Actor --- UC2("(Unregister Patient)")
    Actor --- UC3("(View Patient Info)")
    Actor --- UC4("(Transfer Data)")
    Actor --- UC5("(Contact Patient)")
```

---

## 3. Sequence Diagrams
Sequence diagrams capture the dynamic, time-ordered sequence of interactions between system objects and actors.

### 3.1 Key Sequence Diagram Notations
*   **Objects / Actors (Top Box):** Entities involved in the interaction (e.g., `P: PatientInfo`, `AS: Authorization`).
*   **Lifeline (Vertical Dashed Line):** Represents the existence of an object over time.
*   **Activation Bar (Vertical Rectangle):** Indicates the period during which an object is executing an operation.
*   **Solid Arrow ($\rightarrow$):** Synchronous method call or message.
*   **Dashed Arrow ($\dashleftarrow$):** Return value/reply message.
*   **`alt` Box (Combined Fragment):** Represents alternative conditional branches (guarded by `[condition]`).
*   **Object Creation (`create`):** Indicates dynamic instantiation of a new object during execution (e.g., `:Summary`).

---

### 3.2 Sequence Diagram 1: View Patient Information

```mermaid
%%{init: { 'theme': 'base', 'themeVariables': { 'primaryColor': '#e0f7fa', 'primaryTextColor': '#004d40', 'primaryBorderColor': '#00838f', 'lineColor': '#651fff', 'signalColor': '#651fff', 'signalTextColor': '#c2185b', 'labelBoxBkgColor': '#fff8e1', 'labelBoxBorderColor': '#ffa000', 'labelBoxTextColor': '#b71c1c', 'loopTextColor': '#006064' } } }%%
sequenceDiagram
    autonumber
    actor Rec as Medical Receptionist
    participant P as P: PatientInfo
    participant DB as D: Mentcare-DB
    participant Auth as AS: Authorization

    Rec->>P: ViewInfo (PID)
    activate P
    P->>DB: report (Info, PID, UID)
    activate DB
    DB->>Auth: authorize (Info, UID)
    activate Auth
    Auth-->>DB: authorization status
    deactivate Auth

    alt authorization OK
        DB-->>P: Patient info
        P-->>Rec: Display patient details
    else authorization fail
        DB-->>P: Error (no access)
        P-->>Rec: Display error message
    end

    deactivate DB
    deactivate P
```

---

### 3.3 Sequence Diagram 2: Transfer Data (Textbook Diagram)
Below is the official textbook sequence diagram for transferring data to the national Patient Record System (PRS):

![Sequence Diagram for Transfer Data](images/transfer-data.png)

#### Equivalent Sequence Diagram Flow:

```mermaid
%%{init: { 'theme': 'base', 'themeVariables': { 'primaryColor': '#e0f7fa', 'primaryTextColor': '#004d40', 'primaryBorderColor': '#00838f', 'lineColor': '#651fff', 'signalColor': '#651fff', 'signalTextColor': '#c2185b', 'labelBoxBkgColor': '#fff8e1', 'labelBoxBorderColor': '#ffa000', 'labelBoxTextColor': '#b71c1c', 'loopTextColor': '#006064' } } }%%
sequenceDiagram
    autonumber
    actor Rec as Medical Receptionist
    participant P as P: PatientInfo
    participant DB as D: Mentcare-DB
    participant Auth as AS: Authorization
    participant PRS as PRS: System

    Rec->>PRS: login ()
    activate PRS
    PRS-->>Rec: ok

    alt [sendInfo]
        Rec->>P: updateInfo ()
        activate P
        P->>Auth: authorize (TF, UID)
        activate Auth
        Auth-->>P: authorization
        deactivate Auth
        P->>PRS: updatePRS (UID)
        PRS->>DB: update (PID)
        DB-->>PRS: update OK
        PRS-->>Rec: Message (OK)
        deactivate P
    else [sendSummary]
        Rec->>P: UpdateSummary ()
        activate P
        P->>Auth: authorize (TF, UID)
        activate Auth
        Auth-->>P: authorization
        deactivate Auth
        P->>DB: summarize (UID)
        activate DB
        create participant Summary as :Summary
        DB->>Summary: create ()
        Summary-->>DB: summary instance
        DB->>PRS: update (PID)
        deactivate DB
        PRS-->>Rec: Message (OK)
        deactivate P
    end

    Rec->>PRS: logout ()
    deactivate PRS
```

---

## 4. Solved Practical Exam Problem

### Problem Statement
> **Exam Question (10 Marks):**
> *An **Online Quiz & Certification System (OQCS)** allows a Student to submit quiz answers. The system operates as follows:*
> 1. *The Student submits their quiz answers via the UI object (`Q: QuizUI`).*
> 2. *`Q: QuizUI` requests the `E: EvaluationEngine` to grade the submission.*
> 3. *`E: EvaluationEngine` fetches correct answer keys from `D: QuizDB` and calculates the percentage score.*
> 4. *If the score is $\ge 70\%$, `E: EvaluationEngine` dynamically creates a `:Certificate` object, records the pass result in `D: QuizDB`, and returns a success message with a PDF download link.*
> 5. *If the score is $< 70\%$, `E: EvaluationEngine` updates the retake counter in `D: QuizDB` and returns a failure message.*
>
> **Tasks:**
> 1. Write the **Use Case Tabular Specification** for "Submit Quiz".
> 2. Draw the complete **UML Sequence Diagram** using `alt` branching and dynamic object creation (`:Certificate`).

---

### Solution

#### Task 1: Tabular Specification for "Submit Quiz" Use Case

| Field | Description |
| :--- | :--- |
| **Use Case Name** | Submit Quiz Answers |
| **Actors** | Student (Primary User), Evaluation Engine |
| **Description** | Student submits completed quiz answers to be graded automatically by the evaluation engine. |
| **Data** | Student ID, Quiz ID, Answer array, Score, Certificate ID. |
| **Stimulus** | Student clicks the "Submit Quiz" button on the UI. |
| **Response** | Score display with a Certificate download link (if passed) or Retake prompt (if failed). |
| **Comments** | Passing threshold is strictly set to 70%. |

#### Task 2: Sequence Diagram with `alt` Branching & Dynamic Object Creation

```mermaid
%%{init: { 'theme': 'base', 'themeVariables': { 'primaryColor': '#e0f7fa', 'primaryTextColor': '#004d40', 'primaryBorderColor': '#00838f', 'lineColor': '#651fff', 'signalColor': '#651fff', 'signalTextColor': '#c2185b', 'labelBoxBkgColor': '#fff8e1', 'labelBoxBorderColor': '#ffa000', 'labelBoxTextColor': '#b71c1c', 'loopTextColor': '#006064' } } }%%
sequenceDiagram
    autonumber
    actor Stu as Student
    participant UI as Q: QuizUI
    participant Eng as E: EvaluationEngine
    participant DB as D: QuizDB

    Stu->>UI: submitAnswers (StudentID, QuizID, Answers)
    activate UI
    UI->>Eng: gradeSubmission (StudentID, QuizID, Answers)
    activate Eng
    Eng->>DB: getAnswerKey (QuizID)
    activate DB
    DB-->>Eng: AnswerKey Data
    deactivate DB

    Eng->>Eng: computeScore ()

    alt [Score >= 70%]
        create participant Cert as :Certificate
        Eng->>Cert: create (StudentID, QuizID, Score)
        Cert-->>Eng: CertID
        Eng->>DB: recordPass (StudentID, QuizID, CertID)
        Eng-->>UI: PassResult (Score, CertLink)
        UI-->>Stu: Display Certificate & Pass Screen
    else [Score < 70%]
        Eng->>DB: incrementRetakeCount (StudentID, QuizID)
        Eng-->>UI: FailResult (Score, RetakePrompt)
        UI-->>Stu: Display Score & Retake Prompt
    end

    deactivate Eng
    deactivate UI
```

#### Diagram Explanation:
1.  **Synchronous Message (`1`):** Student triggers `submitAnswers(...)` on `Q: QuizUI`.
2.  **Internal Computation (`5`):** `E: EvaluationEngine` self-calls `computeScore()`.
3.  **Dynamic Creation (`alt` Branch 1):** When `[Score >= 70%]`, `E: EvaluationEngine` executes `create` to instantiate a new `:Certificate` object.
4.  **Alternative Branch (`alt` Branch 2):** When `[Score < 70%]`, execution switches to incrementing retake counts without creating a certificate object.


<div class="page-break"></div>

# Structural Models: Class Diagrams, Generalization, and Aggregation
*(Based on Ian Sommerville, "Software Engineering" - Chapter 5)*

**Structural models** display the static organization of a system in terms of the components that make up the system and their relationships.

---

## 1. Fundamentals of Structural Models

*   **Static Models:** Show the organization of the system design (class structures, packages, deployment nodes).
*   **Dynamic Models:** Show the organization of the system during runtime execution (interacting threads, object instances).
*   **Primary Tool:** **UML Class Diagrams** are used to model static object-oriented structures, showing object classes, their internal details, and relationships.

---

## 2. UML Class Diagrams and Associations

### 2.1 The Three-Compartment Class Box
In UML, an object class is drawn as a rectangle split into three sections:

```mermaid
%%{init: { 'theme': 'base', 'themeVariables': { 'primaryColor': '#e0f7fa', 'primaryTextColor': '#004d40', 'primaryBorderColor': '#00838f', 'lineColor': '#651fff' } } }%%
classDiagram
    class Consultation {
        +String Doctors
        +Date Date
        +Time Time
        +String Clinic
        +String Reason
        +String MedicationPrescribed
        +String TreatmentPrescribed
        +New()
        +Prescribe()
        +RecordNotes()
        +Transcribe()
    }
```

1.  **Top Compartment:** Class Name (e.g., `Consultation`).
2.  **Middle Compartment:** Class Attributes (variables/characteristics).
3.  **Bottom Compartment:** Class Operations / Methods (functions associated with the class).

---

### 2.2 Associations and Multiplicity
An **association** is a link between classes indicating a relationship. Annotations at line ends show **multiplicity**:

| Multiplicity Notation | Meaning | Real-World Example |
| :--- | :--- | :--- |
| **`1`** | Exactly one object instance | Each `Patient` has exactly `1` `Patient Record`. |
| **`1..*`** | One or more objects (at least 1) | A `Doctor` prescribes `1..*` `Treatment` records. |
| **`1..4`** | Range from 1 to 4 objects | A `Consultation` involves `1..4` `Doctors`. |
| **`*` or `0..*`** | Zero or more objects (any number) | A `Patient` can have `0..*` `Consultations`. |

#### Mentcare System Class Association Overview:

```mermaid
%%{init: { 'theme': 'base', 'themeVariables': { 'primaryColor': '#e3f2fd', 'primaryTextColor': '#0d47a1', 'primaryBorderColor': '#1976d2', 'lineColor': '#7c4dff', 'lineTextColor': '#c2185b' } } }%%
classDiagram
    Patient "1" -- "1" PatientRecord : maintains
    Patient "1..*" -- "1..*" Condition : diagnosed with
    Patient "1" -- "1..*" Consultation : attends
    Consultation "1..*" -- "1..4" HospitalDoctor : involves
    Consultation "1..*" -- "1..*" Medication : prescribes
    Consultation "1..*" -- "1..*" Treatment : prescribes
    Consultant "1..*" -- "1..*" Patient : referred-to
    GeneralPractitioner "1..*" -- "1..*" Patient : referred-by
```

---

## 3. Generalization (Inheritance)

**Generalization** is an abstraction technique used to manage complexity by placing common attributes and operations in a high-level **superclass**, which lower-level **subclasses** inherit.

### 3.1 Key Generalization Rules
*   **UML Notation:** Solid arrow with a **hollow triangular arrowhead ($\triangle$) pointing UP toward the superclass**.
*   **Inheritance:** Subclasses inherit all attributes and methods of the superclass and add their own specialized fields.

### 3.2 Mentcare Doctor Inheritance Hierarchy

```mermaid
%%{init: { 'theme': 'base', 'themeVariables': { 'primaryColor': '#fff3e0', 'primaryTextColor': '#e65100', 'primaryBorderColor': '#fb8c00', 'lineColor': '#651fff' } } }%%
classDiagram
    class Doctor {
        +String Name
        +String Phone
        +String Email
        +Register()
        +DeRegister()
    }

    class GeneralPractitioner {
        +String PracticeName
        +String PracticeAddress
    }

    class HospitalDoctor {
        +String StaffNumber
        +String PagerNumber
    }

    class TraineeDoctor {
        +String SupervisorID
    }

    class TeamDoctor {
        +String TeamID
    }

    class Consultant {
        +String Specialty
    }

    Doctor <|-- GeneralPractitioner
    Doctor <|-- HospitalDoctor
    HospitalDoctor <|-- TraineeDoctor
    HospitalDoctor <|-- TeamDoctor
    HospitalDoctor <|-- Consultant
```

---

## 4. Aggregation (Whole-Part Relationship)

**Aggregation** models a composition where one object (the **Whole**) is composed of or contains other objects (the **Parts**).

### 4.1 Key Aggregation Rules
*   **UML Notation:** A **hollow diamond ($\diamond$)** placed at the line end attached to the **Whole / Composite class**.
*   **Exam Distinction:** If the composite class is destroyed, component parts may still exist independently in memory.

#### Mentcare Patient Record Aggregation Example:

```mermaid
%%{init: { 'theme': 'base', 'themeVariables': { 'primaryColor': '#e8f5e9', 'primaryTextColor': '#1b5e20', 'primaryBorderColor': '#4caf50', 'lineColor': '#651fff', 'lineTextColor': '#c2185b' } } }%%
classDiagram
    class PatientRecord {
        +String RecordID
        +Date CreatedDate
        +OpenRecord()
        +ArchiveRecord()
    }
    class Patient {
        +String PatientID
        +String Name
        +String Address
    }
    class Consultation {
        +String ConsultationID
        +Date Date
        +String Reason
    }

    PatientRecord "1" o-- "1" Patient : contains
    PatientRecord "1" o-- "1..*" Consultation : aggregates
```

---

## 5. Solved Practical Exam Problem

### Problem Statement
> **Exam Question (10 Marks):**
> *Design a complete UML Class Diagram for a **University Library Management System**. The system requirements are:*
> 1. *A base class `LibraryMember` holds `memberID`, `name`, `email` and methods `borrowItem()`, `returnItem()`.*
> 2. *`LibraryMember` has two subclasses: `Student` (adds `rollNo`, `maxLoans=5`) and `Faculty` (adds `department`, `maxLoans=10`).*
> 3. *A `LibraryMember` initiates `0..*` `LoanRecord` objects (`1` member $\rightarrow$ `0..*` loans).*
> 4. *Each `LoanRecord` holds `loanID`, `issueDate`, `dueDate`, `fineAmount` and method `calculateFine()`.*
> 5. *A `CatalogItem` (the Whole) aggregates `1..*` physical `BookCopy` objects (the Parts).*
>
> **Tasks:**
> 1. Draw the complete **UML Class Diagram** showing 3-compartment classes, generalization arrows, aggregation diamonds, and multiplicities.
> 2. Explain the relationship between `LibraryMember`, `Student`, and `Faculty`.

---

### Solution

#### Task 1: Complete UML Class Diagram

```mermaid
%%{init: { 'theme': 'base', 'themeVariables': { 'primaryColor': '#e0f7fa', 'primaryTextColor': '#004d40', 'primaryBorderColor': '#00838f', 'lineColor': '#651fff', 'lineTextColor': '#c2185b' } } }%%
classDiagram
    class LibraryMember {
        +String memberID
        +String name
        +String email
        +borrowItem()
        +returnItem()
    }

    class Student {
        +String rollNo
        +int maxLoans = 5
    }

    class Faculty {
        +String department
        +int maxLoans = 10
    }

    class LoanRecord {
        +String loanID
        +Date issueDate
        +Date dueDate
        +double fineAmount
        +calculateFine()
    }

    class CatalogItem {
        +String isbn
        +String title
        +String author
        +searchCatalog()
    }

    class BookCopy {
        +String copyID
        +String status
        +updateStatus()
    }

    %% Generalization (Inheritance) Relationships
    LibraryMember <|-- Student
    LibraryMember <|-- Faculty

    %% Association Relationship
    LibraryMember "1" -- "0..*" LoanRecord : issues

    %% Aggregation (Whole-Part) Relationship
    CatalogItem "1" o-- "1..*" BookCopy : aggregates
    BookCopy "1" -- "0..1" LoanRecord : associated with
```

#### Task 2: Structural Relationship Explanation
1.  **Generalization (`LibraryMember <|-- Student` & `Faculty`):**
    *   `LibraryMember` is the **Superclass** containing common member data (`memberID`, `name`, `email`, `borrowItem()`).
    *   `Student` and `Faculty` are **Subclasses** inheriting all member attributes while defining role-specific loan limits (`maxLoans=5` vs `maxLoans=10`).
2.  **Aggregation (`CatalogItem 1 o-- 1..* BookCopy`):**
    *   `CatalogItem` represents the general book title entry (the **Whole**), which aggregates multiple physical copies (`BookCopy`, the **Parts**) using the hollow diamond (`o--`).
3.  **Multiplicities:**
    *   `LibraryMember "1" -- "0..*" LoanRecord`: One member can hold zero or multiple active loan records.
    *   `CatalogItem "1" o-- "1..*" BookCopy`: One catalog entry must aggregate at least 1 physical copy.


<div class="page-break"></div>

# Behavioral Models: Data-Driven, Event-Driven, and Model-Driven Architecture
*(Based on Ian Sommerville, "Software Engineering" - Chapter 5)*

**Behavioral models** describe the dynamic execution behavior of a software system as it responds to stimuli from its environment.

---

## 1. Fundamentals of Behavioral Modeling

System stimuli fall into two primary categories:

| Stimulus Type | System Characteristics | Primary Domain | UML Diagram Used |
| :--- | :--- | :--- | :--- |
| **Data-Driven** | Processing is triggered by the arrival of input data. The system executes a sequence of data transformations. | Business systems, billing, batch processing. | Activity Diagrams (with Data Objects), Left-to-Right Sequence Diagrams |
| **Event-Driven** | Processing is triggered by external or internal events. The system changes state in response to signals. | Real-time embedded systems, IoT devices, control systems. | State Machine Diagrams (Statecharts) |

---

## 2. Data-Driven Modeling
Data-driven models show the sequence of actions involved in processing input data and generating output.

### 2.1 UML Activity Diagrams with Data Objects
Historically represented using Data Flow Diagrams (DFDs), modern UML represents data flows by combining **Activities** (rounded rectangles) with **Data Objects** (rectangles):

```mermaid
%%{init: { 'theme': 'base', 'themeVariables': { 'primaryColor': '#e0f7fa', 'primaryTextColor': '#004d40', 'primaryBorderColor': '#00838f', 'lineColor': '#00838f', 'lineTextColor': '#c2185b' } } }%%
graph LR
    Sensor["[Blood Sugar Sensor]"] --> GetVal["Get Sensor Value"]
    GetVal --> DataObj["[Sensor Data]"]
    DataObj --> CompSugar["Compute Sugar Level"]
    CompSugar --> SugarObj["[Blood Sugar Level]"]
    SugarObj --> CalcDeliv["Calculate Insulin Delivery"]
    CalcDeliv --> ReqObj["[Insulin Requirement]"]
    ReqObj --> CalcCmd["Calculate Pump Commands"]
    CalcCmd --> CmdObj["[Pump Control Commands]"]
    CmdObj --> CtrlPump["Control Pump"]
    CtrlPump --> Pump["[Insulin Pump]"]
```

*   **Activities (Rounded Boxes):** Processing steps (`Get Sensor Value`, `Compute Sugar Level`).
*   **Data Objects (Rectangles):** Transient data artifacts passed between steps (`Sensor Data`, `Insulin Requirement`).

### 2.2 Sequence Diagram Data-Flow Representation
Alternatively, sequence diagrams drawn so that messages flow primarily left-to-right highlight object-driven data processing (e.g., an Order Processing workflow updating an `«datastore» Orders` object).

---

## 3. Event-Driven Modeling (State Machine Diagrams)

Event-driven modeling assumes a system exists in a finite number of **states** and that stimuli cause **transitions** between states.

### 3.1 Microwave Oven State Diagram (Textbook Diagram)
Below is the official textbook state diagram for the microwave oven control system:

![State Diagram of a Microwave Oven](images/microwave.png)

#### Equivalent State Diagram Structure:

```mermaid
%%{init: { 'theme': 'base', 'themeVariables': { 'primaryColor': '#fff3e0', 'primaryTextColor': '#e65100', 'primaryBorderColor': '#fb8c00', 'lineColor': '#651fff', 'lineTextColor': '#b71c1c' } } }%%
stateDiagram-v2
    [*] --> Waiting
    Waiting : Waiting\ndo: display 'Waiting'
    HalfPower : HalfPower\ndo: set power = 300
    FullPower : FullPower\ndo: set power = 600
    SetTime : SetTime\ndo: get number\nexit: set time
    Disabled : Disabled\ndo: display 'Door open'
    Enabled : Enabled\ndo: display 'Ready'
    Operation : Operation\ndo: operate oven

    Waiting --> HalfPower : Half power
    Waiting --> FullPower : Full power
    HalfPower --> SetTime : Number
    FullPower --> SetTime : Number
    SetTime --> Disabled : Door open
    SetTime --> Enabled : Door closed
    Disabled --> Enabled : Door closed
    Enabled --> Operation : Start
    Operation --> Waiting : Timer / display 'Waiting'
    Operation --> Disabled : Door open
    Operation --> Waiting : Cancel
```

---

### 3.2 Superstates and Substates
In large state models, the number of states increases rapidly (state explosion). To manage complexity, UML uses **Superstates**:
*   A **Superstate** encapsulates a cluster of separate sub-states into a single high-level state box.
*   On a high-level diagram, it appears as a single state (e.g., `Operation`), but it is expanded into a detailed separate diagram.

#### Expansion of the `Operation` Superstate (Textbook Diagram):
Below is the textbook diagram detailing the sub-states inside the `Operation` superstate:

![State Model of the Operation Superstate](images/operation.png)

#### Substate Workflow Breakdown:
1.  **Checking:** Performs initial status check (`do: check status`). If hardware errors occur (`Turntable fault` or `Emitter fault`), it transitions to `Alarm` (`do: display event`) and then `Disabled`.
2.  **Cook:** If status is `OK`, transitions to `Cook` (`do: run generator`).
3.  **Done:** Upon `Timeout`, transitions to `Done` (`do: buzzer on for 5 secs`).
4.  **Completion / Abort:** Moves back to `Waiting` or `Disabled` if the door is opened.

---

### 3.3 Tabular Description of Microwave States and Stimuli

#### Microwave States Table:
| State | Description |
| :--- | :--- |
| **Waiting** | The oven is waiting for user input. Display shows current time. |
| **Half power** | Power is set to 300 watts. Display shows "Half power." |
| **Full power** | Power is set to 600 watts. Display shows "Full power." |
| **Set time** | Cooking time is set to user input value. Display shows cooking time. |
| **Disabled** | Operation disabled for safety (door open). Interior light ON. Display shows "Not ready." |
| **Enabled** | Operation enabled. Interior light OFF. Display shows "Ready to cook." |
| **Operation** | Oven actively cooking. Interior light ON. Display shows timer countdown. Buzzer sounds for 5 seconds on completion. |

#### Microwave Stimuli Table:
| Stimulus | Trigger Description |
| :--- | :--- |
| **Half power** | User pressed the half-power button. |
| **Full power** | User pressed the full-power button. |
| **Timer** | User pressed a timer button. |
| **Number** | User pressed a numeric key. |
| **Door open** | Oven door switch opened. |
| **Door closed** | Oven door switch closed. |
| **Start** | User pressed the Start button. |
| **Cancel** | User pressed the Cancel button. |

---

## 4. Model-Driven Architecture (MDA) and Model-Driven Engineering (MDE)

**Model-Driven Engineering (MDE)** is an approach where software models (rather than source code) are the primary outputs of the software process, and executable code is automatically generated from these models.

*   **MDE vs. MDA:**
    *   **Model-Driven Architecture (MDA):** Proposed by the Object Management Group (OMG), MDA focuses specifically on the **design and implementation** stages of development.
    *   **Model-Driven Engineering (MDE):** A broader concept covering all lifecycle phases, including model-based requirements engineering, processes, and model-based testing.

---

## 5. Solved Practical Exam Problem

### Problem Statement
> **Exam Question (10 Marks):**
> *Design a complete UML State Machine Diagram for an **Automated Washing Machine Control System**. The system requirements state:*
> 1. *The machine starts in `Idle` (`do: display "SELECT PROGRAM"`).*
> 2. *Selecting a cycle moves it to `ProgramSelected` (`do: display cycle time`).*
> 3. *Pressing `Start` [door closed] moves it to the `Washing` superstate.*
> 4. *The `Washing` superstate contains sub-states: `Soaking` $\rightarrow$ `WashingCycle` $\rightarrow$ `Rinsing` $\rightarrow$ `Spinning`.*
> 5. *Upon completion, it transitions to `Completed` (`entry: unlock door`, `do: buzzer 5s`).*
> 6. *Opening the door or pressing Cancel during active washing aborts to `Aborting` (`entry: stop motor & drain`).*
>
> **Tasks:**
> 1. Explain the concept of **Superstates** and why they are necessary in event-driven modeling.
> 2. Draw the complete **UML State Diagram** incorporating superstate concepts and transition conditions.

---

### Solution

#### Task 1: Concept of Superstates
A **Superstate** groups related substates into a higher-level abstraction. It is necessary in state-based modeling because:
1.  **Prevents State Explosion:** Avoids drawing dozens of repeating transition arrows (e.g., drawing `Cancel` transitions from 5 different sub-states to `Idle` can be replaced by a single transition from the `Washing` superstate).
2.  **Improves Readability:** Allows system designers to present high-level architecture before zooming into substate implementation details.

#### Task 2: Washing Machine State Diagram

```mermaid
%%{init: { 'theme': 'base', 'themeVariables': { 'primaryColor': '#e8f5e9', 'primaryTextColor': '#1b5e20', 'primaryBorderColor': '#4caf50', 'lineColor': '#651fff', 'lineTextColor': '#b71c1c' } } }%%
stateDiagram-v2
    [*] --> Idle
    Idle : Idle\ndo: display 'SELECT PROGRAM'
    ProgramSelected : ProgramSelected\ndo: display cycle time
    WashingSuperstate : Washing Superstate (Soak -> Wash -> Rinse -> Spin)
    Aborting : Aborting\nentry: stop motor & drain water\nexit: unlock door
    Completed : Completed\nentry: unlock door\ndo: buzzer 5s

    Idle --> ProgramSelected : Select Program
    ProgramSelected --> WashingSuperstate : Start [door closed]
    ProgramSelected --> Idle : Cancel

    WashingSuperstate --> Completed : Cycle Finished
    WashingSuperstate --> Aborting : Cancel / Door Open
    
    Aborting --> Idle : Drain Complete
    Completed --> Idle : Reset
```


<div class="page-break"></div>

# Model-Driven Architecture (MDA) and Model-Driven Engineering (MDE)
*(Based on Ian Sommerville, "Software Engineering" - Chapter 5)*

**Model-Driven Engineering (MDE)** is an approach to software development where graphical models, rather than source code programs, are the primary outputs of the development process. Executable code is automatically generated from these models.

---

## 1. MDE vs. MDA

| Aspect | Model-Driven Engineering (MDE) | Model-Driven Architecture (MDA) |
| :--- | :--- | :--- |
| **Origin & Focus** | Broader software engineering paradigm. | Proposed by the Object Management Group (OMG). |
| **Lifecycle Scope** | Applies to **all** phases (Requirements, Design, Testing, Maintenance). | Focuses specifically on **Design and Implementation**. |
| **Core Goal** | Raises software abstraction so engineers do not deal with language syntax or execution platforms. | Standardizes platform-independent model transformations to code. |

---

## 2. The Three MDA Model Abstraction Levels

MDA recommends creating three distinct levels of abstract system models:

```mermaid
graph TD
    CIM["1. Computation-Independent Model (CIM)\n(Domain / Business Abstractions)"] -->|Human Expert Mapping| PIM["2. Platform-Independent Model (PIM)\n(UML Class & State Models)"]
    PIM -->|Translator 1| PSM1["3a. Platform-Specific Model (PSM)\n(J2EE / Spring Boot)"]
    PIM -->|Translator 2| PSM2["3b. Platform-Specific Model (PSM)\n(.NET / C#)"]
    PSM1 -->|Code Generator| Code1["Executable Java Program"]
    PSM2 -->|Code Generator| Code2["Executable C# Program"]

    style CIM fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style PIM fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style PSM1 fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
    style PSM2 fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

### 2.1 Computation-Independent Model (CIM)
*   **Definition:** Also called **Domain Models**, CIMs represent high-level business concepts and domain abstractions without any reference to software systems or technology.
*   *Examples:* Security CIM (identifying assets and user roles), Hospital Patient Record CIM (patients, consultations).

### 2.2 Platform-Independent Model (PIM)
*   **Definition:** Models the operational behavior and static structure of the system without reference to its execution platform or middleware.
*   *Format:* Expressed using standard UML class diagrams, activity models, and statecharts.

### 2.3 Platform-Specific Models (PSM)
*   **Definition:** Transformations of the PIM tailored for specific target execution platforms (e.g., J2EE, .NET, Android).
*   *Layers:* There can be multiple layers of PSM (e.g., middleware-specific PSM followed by database-specific PSM).

---

## 3. MDA Transformation Pipeline and Tooling

### 3.1 Model Transformation Process

```mermaid
graph LR
    PIM["PIM\n(UML)"] --> Trans["Platform-Specific\nTranslator Engine"]
    Rules["Domain Patterns &\nPlatform Rules"] --> Trans
    Trans --> PSM["PSM\n(Target Model)"]
    PSM --> CodeGen["Code Generator"]
    CodeGen --> Code["Executable Source Code"]

    style PIM fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style Code fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

1.  **CIM to PIM Translation:** Requires **human intervention** (domain experts) because linking abstract business domain concepts (e.g., security roles vs. hospital staff) cannot be automated fully by AI or rules engines.
2.  **PIM to PSM Translation:** Automated by commercial and open-source translation engines using platform-specific patterns and libraries.
3.  **PSM to Code Generation:** Automated compilation of PSM into source files (Java, C#, C++) using tools like **Executable UML (xUML)**.

---

## 4. Why MDA Has Faced Slow Mainstream Adoption

Although MDA promises automatic code generation and platform independence, mainstream adoption has been slow due to 4 major obstacles:

1.  **Abstraction Misalignment:** Abstractions ideal for high-level stakeholder discussions are rarely the right abstractions for implementation (which often rely on commercial off-the-shelf component integration).
2.  **Coding is Not the Primary Bottleneck:** In complex enterprise software, writing source code is relatively easy compared to **Requirements Engineering, Security/Dependability Analysis, Legacy System Integration, and Testing**. MDA only speeds up code generation.
3.  **High Tooling & Maintenance Costs:** Off-the-shelf tools rarely support custom in-house libraries. Building and maintaining custom MDA model translators requires high investment, which is unfeasible for standard platforms (Windows/Linux).
4.  **Conflict with Agile Methodologies:** Extensive up-front modeling directly contradicts the Agile Manifesto (which favors working code over comprehensive documentation). *Exception:* Companies like Motorola have successfully combined Agile development with automated model code generation.

> [!NOTE]
> **MDA Success Domain:** MDA has been most successful in **systems products** (e.g., automotive control, aerospace, air traffic control) where software has a multi-decade lifetime, hardware platforms change frequently, and domain rules are highly formalized.

---

## 5. Solved Practical Exam Problem

### Problem Statement
> **Exam Question (10 Marks):**
> *A financial enterprise is engineering a **Cross-Border Payment Gateway System** that must be deployed on both **J2EE (Java)** and **Microsoft .NET (C#)** platforms.*
> 
> **Tasks:**
> 1. Define the 3 levels of MDA models (CIM, PIM, PSM) for this Payment Gateway.
> 2. Draw the **MDA Model Transformation Diagram** showing how one PIM yields code for both platforms.
> 3. State 3 key reasons why enterprise software companies often hesitate to adopt MDA.

---

### Solution

#### Task 1: MDA Model Levels for Payment Gateway
1.  **CIM (Computation-Independent Model):** High-level financial domain model defining currency exchange rules, compliance regulation abstractions, and fraud risk thresholds.
2.  **PIM (Platform-Independent Model):** UML Class and State diagrams defining `Account`, `Transaction`, `PaymentProcessor` objects and validation statecharts without specifying database or language frameworks.
3.  **PSM (Platform-Specific Model):**
    *   *J2EE PSM:* Maps `PaymentProcessor` to Spring Boot `@Service` beans and JPA entities.
    *   *.NET PSM:* Maps `PaymentProcessor` to ASP.NET Core Controllers and Entity Framework models.

#### Task 2: MDA Model Transformation Diagram

```mermaid
graph TD
    PIM["Platform-Independent Model (PIM)\nPayment Gateway UML Specs"] --> J2EE_Trans["J2EE Model Translator"]
    PIM --> NET_Trans[".NET Model Translator"]

    J2EE_Trans --> J2EE_PSM["J2EE Specific Model"]
    NET_Trans --> NET_PSM[".NET Specific Model"]

    J2EE_PSM --> Java_Gen["Java Code Generator"]
    NET_PSM --> CSharp_Gen["C# Code Generator"]

    Java_Gen --> Java_App["Executable Java / Spring Application"]
    CSharp_Gen --> CSharp_App["Executable .NET / C# Application"]

    style PIM fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style Java_App fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
    style CSharp_App fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

#### Task 3: 3 Reasons for Slow Enterprise Adoption
1.  **Custom Tooling Costs:** Off-the-shelf MDA tools cannot handle custom enterprise banking APIs, requiring expensive in-house translator development.
2.  **Implementation is Not the Core Problem:** Major risks lie in security auditing, banking compliance, and legacy mainframe integration—areas MDA does not solve.
3.  **Agile Preference:** Modern teams prefer iterative code refactoring over heavy up-front UML model translation pipelines.


<div class="page-break"></div>

# Architectural Design and Architectural Design Decisions
*(Based on Ian Sommerville, "Software Engineering" - Chapter 6)*

**Architectural design** is the process of understanding how a software system should be organized and designing its high-level structural framework. It serves as the critical link between requirements engineering and detailed software design.

---

## 1. Fundamentals of Software Architecture

### 1.1 Architectural Refactoring vs. Component Refactoring

> [!IMPORTANT]
> **Exam Concept:** Why is architectural design done early?
> *   **Component Refactoring:** Relatively easy and inexpensive to modify individual classes or functions during development.
> *   **Architectural Refactoring:** Extremely expensive and difficult because changing the system architecture requires modifying and re-testing almost every component in the system.

### 1.2 Two Levels of Architectural Abstraction
1.  **Architecture in the Small:** Concerned with the architecture of individual programs and how a single program is decomposed into components.
2.  **Architecture in the Large:** Concerned with complex enterprise systems that include multiple programs, databases, and distributed services across different computers and organizations.

### 1.3 Three Key Advantages of Explicit Architecture Design (Bass et al.)
1.  **Stakeholder Communication:** Provides a high-level, abstract model that non-technical business stakeholders, managers, and engineers can discuss without getting bogged down in low-level code details.
2.  **System Analysis:** Allows early evaluation of whether the proposed system can satisfy critical quality attributes like performance, reliability, and security.
3.  **Large-Scale Reuse:** Architectural models can be reused across an entire family of related applications (**Software Product-Line Architectures**).

---

## 2. Abstract Architectural Models (Block Diagrams)

Informal block diagrams represent architectural components as boxes and data/control flow as arrows.

### Packing Robot Control System Architecture Example:

```mermaid
graph TD
    Vision["Vision System"] --> ObjID["Object Identification System"]
    ObjID --> PackSel["Packaging Selection System"]
    PackSel --> PackSys["Packing System"]

    PackSys --> ArmCtrl["Arm Controller"]
    PackSys --> GripCtrl["Gripper Controller"]
    PackSys --> ConvCtrl["Conveyor Controller"]

    style Vision fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style PackSys fill:#fff3e0,stroke:#e65100,stroke-width:2px
```

*   **Higher-Level Components:** Vision system, Object identification, Packaging selection.
*   **Lower-Level Controllers:** Arm controller, Gripper controller, Conveyor controller.

---

## 3. The 8 Fundamental Architectural Design Decisions

Architectural design is a creative decision-making process. System architects must answer 8 fundamental questions:

```mermaid
graph TD
    Q1["1. Is there a generic application template?"] --> Architecture["System Architectural Framework"]
    Q2["2. How will the system be distributed across hardware?"] --> Architecture
    Q3["3. What Architectural Patterns or styles apply?"] --> Architecture
    Q4["4. What fundamental approach will structure the system?"] --> Architecture
    Q5["5. How will components be decomposed into sub-components?"] --> Architecture
    Q6["6. What control strategy manages component execution?"] --> Architecture
    Q7["7. What organization best delivers Non-Functional Requirements?"] --> Architecture
    Q8["8. How will the architectural design be documented?"] --> Architecture

    style Architecture fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

---

## 4. How Non-Functional Requirements (NFRs) Drive Architecture

> [!CAUTION]
> **Exam Question Focus:** *"Individual components implement functional requirements, but system architecture dictates non-functional quality attributes."*

The choice of architectural style depends heavily on the primary Non-Functional Requirements (NFRs) of the system:

```mermaid
graph TD
    NFR["Non-Functional System Requirements"] --> Perf["1. Performance\n(Co-locate large components)"]
    NFR --> Sec["2. Security\n(Layered onion architecture)"]
    NFR --> Safe["3. Safety\n(Co-locate safety operations)"]
    NFR --> Avail["4. Availability\n(Redundant components & hot-swapping)"]
    NFR --> Maint["5. Maintainability\n(Fine-grained self-contained modules)"]

    style NFR fill:#ffebee,stroke:#c62828,stroke-width:2px
```

### 4.1 Architectural Design Rules for Each Quality Attribute

1.  **Performance:**
    *   *Design Rule:* Localize critical operations within a **small number of large, co-located components** deployed on the same machine to eliminate network communication latency.
2.  **Security:**
    *   *Design Rule:* Use a **layered (onion) architecture** where the most critical assets are protected inside the innermost layers, and high-level validation checks are performed at outer layers.
3.  **Safety:**
    *   *Design Rule:* Co-locate safety-critical operations in a single small component (or isolated sub-system). This simplifies safety validation and enables dedicated emergency shutdown sub-systems.
4.  **Availability:**
    *   *Design Rule:* Include **redundant components** and fault-tolerant mechanisms so components can be updated or replaced without shutting down the system (hot-swapping).
5.  **Maintainability:**
    *   *Design Rule:* Use **fine-grained, self-contained, decoupled components**. Separate data producers from data consumers and avoid shared central data structures.

---

### 4.2 Architectural NFR Trade-off Conflicts

| Conflict Pair | Trade-off Friction | Resolution Strategy |
| :--- | :--- | :--- |
| **Performance vs. Maintainability** | Performance requires *large, co-located components* (less communication), whereas Maintainability requires *small, fine-grained components* (easy to change). | Use fine-grained modules during design, but bundle critical hot-paths into unified execution units at deployment. |
| **Security vs. Performance** | Layered security adds encryption and validation overhead at every boundary, slowing down transactions. | Apply heavy security checks at outer entry boundaries and cache validation tokens for inner operations. |

---

---

## 5. Architectural Views and Descriptions

Because a single graphical diagram cannot show all aspects of a system, software architects use **multiple architectural views** to present different system perspectives.

### 5.1 Kruchten's 4+1 View Model of Software Architecture

```mermaid
graph TD
    LV["1. Logical View\n(System abstractions as objects/classes)"] --- SC["+1 Use Cases & Scenarios\n(Unifies & validates all 4 views)"]
    PV["2. Process View\n(Runtime processes & thread concurrency)"] --- SC
    DV["3. Development View\n(Module breakdown for developers/teams)"] --- SC
    PhV["4. Physical View\n(Hardware topology & network distribution)"] --- SC

    style SC fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style LV fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style PV fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
    style DV fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px
    style PhV fill:#ffebee,stroke:#c62828,stroke-width:2px
```

1.  **Logical View:** Shows key system abstractions as object classes. Relates business requirements directly to system entities.
2.  **Process View:** Shows runtime composition as interacting threads and processes. Used to evaluate **performance, concurrency, and availability**.
3.  **Development View:** Shows how software is decomposed into packages, modules, and components assigned to individual developers or teams.
4.  **Physical View:** Shows system hardware topology and how software components are distributed across physical servers and processors.
5.  **+1 Scenarios / Use Cases:** Binds the four views together using key user scenarios to demonstrate that the architecture functions as intended.

---

### 5.2 Conceptual Views (Hofmeister et al.)
In addition to Kruchten's views, Hofmeister proposed the **Conceptual View**—an abstract, high-level structural model (such as the Packing Robot diagram in Section 2) used to decompose requirements, explore component reuse, and establish product-line architectures.

---

### 5.3 Architectural Notations: UML vs. ADLs vs. Agile Documentation

| Notation / Approach | Characteristics | Practical Usage |
| :--- | :--- | :--- |
| **Informal Block Diagrams** | Simple boxes (components) and arrows (data/control flow). | Highly intuitive; preferred for whiteboard discussions and stakeholder communication. |
| **UML Diagrams** | Standardized OO modeling (Class, Component, Deployment diagrams). | Used primarily for detailed documentation and Model-Driven Engineering. |
| **Architectural Description Languages (ADLs)** | Specialized formal languages defining components, connectors, and constraints. | Rarely used in mainstream practice because domain experts find ADL syntax difficult to understand. |
| **Agile Documentation Stance** | Focuses on minimal, essential architectural sketches. | Rejects exhaustive up-front 4+1 documentation as wasteful, advocating only for views essential to team communication. |

---

## 6. Solved Practical Exam Problem

### Problem Statement
> **Exam Question (10 Marks):**
> *An enterprise is designing an **Autonomous Banking & Fraud Detection Platform**. The system requires ultra-fast transaction processing (Performance), strict encryption (Security), zero downtime (Availability), and frequent feature updates (Maintainability).*
> 
> **Tasks:**
> 1. Explain **Kruchten's 4+1 View Model** and detail how each view is used.
> 2. Explain how the architect must structure the system to satisfy **Performance, Security, Availability, and Maintainability**.
> 3. State the core architectural conflict between Performance and Maintainability and explain how the compromise is reached.

---

### Solution

#### Task 1: Kruchten's 4+1 Architectural Views
1.  **Logical View:** Maps banking entities (`Account`, `Transaction`, `Customer`) to object classes.
2.  **Process View:** Evaluates thread concurrency and latency in the real-time fraud checking pipeline.
3.  **Development View:** Organizes code into decoupled microservice packages assigned to separate engineering teams.
4.  **Physical View:** Maps containerized services to cloud server nodes, load balancers, and database clusters.
5.  **+1 Scenarios:** Uses a scenario like *"Process $10,000 ATM Withdrawal"* to validate that all 4 views work together seamlessly.

#### Task 2: Architectural Structures for NFRs
*   **Security:** Implement a **Layered Architecture**. The core vault and database sit in the innermost layer, surrounded by authentication, authorization, and API gateway layers.
*   **Performance:** Co-locate the Fraud Detection Engine and Account Ledger on high-speed in-memory servers to eliminate network IPC overhead.
*   **Availability:** Deploy **redundant active-active server clusters** with automated load balancing so individual nodes can be updated with zero downtime.
*   **Maintainability:** Use decoupled microservices for reporting, notifications, and analytics, separating data producers from consumers.

#### Task 3: Performance vs. Maintainability Conflict & Compromise
*   **The Conflict:** Performance demands large, monolithic components to avoid communication delays. Maintainability demands small, fine-grained components for easy updates.
*   **The Compromise:** Use a **Hybrid Architectural Pattern**. The high-frequency core payment pathway uses co-located, larger components (optimizing Performance), while secondary services (reporting, customer support) use fine-grained microservices (optimizing Maintainability).



<div class="page-break"></div>

# Architectural Patterns
*(Based on Ian Sommerville, "Software Engineering" - Chapter 6, Section 6.3)*

An **Architectural Pattern** is a reusable, high-level structural blueprint for organizing software components, based on tried-and-tested software engineering practices.

---

## 1. Quick Exam Definitions & Comparison Matrix

### 1.1 Easy-to-Memorize Definitions
*   **Architectural Pattern:** A reusable template describing a proven system organization, including its context, strengths, and weaknesses.
*   **Model-View-Controller (MVC):** Separates data (**Model**), user interface (**View**), and interaction logic (**Controller**) into 3 decoupled components.
*   **Layered Architecture:** Organizes software into stacked functional layers, where each layer only uses services from the layer directly beneath it.
*   **Repository Architecture:** All system components share data through a single central database (**Repository**) without calling each other directly.
*   **Client-Server Architecture:** Organizes software as network-based **Servers** delivering specialized services to distributed **Client** applications.
*   **Pipe and Filter Architecture:** Data flows sequentially through discrete processing components (**Filters**) connected by data channels (**Pipes**).

---

### 1.2 Master Pattern Comparison Matrix

| Pattern Name | Core Mechanism | Key Advantages | Disadvantages / Risks | Best Suited For |
| :--- | :--- | :--- | :--- | :--- |
| **Model-View-Controller (MVC)** | Separates **Model** (Data), **View** (UI), and **Controller** (Events). | Data and representation change independently; supports multiple views. | Adds code complexity for simple applications. | Web applications, interactive GUI applications. |
| **Layered Architecture** | Organizes system into hierarchical functional layers. | Supports incremental development, multi-platform portability, and security isolation. | Multi-layer interpretation overhead reduces performance; clean layer boundaries can be hard to enforce. | Enterprise software, operating systems, multi-level security systems. |
| **Repository** | Central passive store shared by independent tools. | Components are independent; centralized data management and backup. | Single point of failure; schema changes affect all tools; distribution is difficult. | Software Development IDEs, CAD systems, Command & Control systems. |
| **Client-Server** | Network services delivered by servers to concurrent clients. | Distributed processing across network nodes; servers upgraded transparently. | Single point of failure for specific servers; network latency; DoS risk. | Web applications, video/media streaming libraries, multi-user shared databases. |
| **Pipe and Filter** | Sequential data transformations (**filters**) connected by streams (**pipes**). | Easy to understand; supports transformation reuse; matches business data workflows. | Data formats must be agreed upon; parsing/unparsing overhead; unsuited for interactive GUIs. | Batch processing, invoice/billing systems, signal/image processing pipelines. |

---

## 2. Model-View-Controller (MVC) Pattern

### 2.1 Pattern Structure and Interactions

```mermaid
graph TD
    User["User"] -->|"1. User Events (Clicks/Keypresses)"| Controller["Controller\n(Maps actions to updates & selects view)"]
    Controller -->|"2. View Selection"| View["View\n(Renders model to user)"]
    Controller -->|"3. Requests Model Updates"| Model["Model\n(Encapsulates state & business logic)"]
    Model -->|"4. Change Notification"| View
    View -->|"5. State Query"| Model
    View -->|"6. Renders Display"| User

    style Model fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style View fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style Controller fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

### 2.2 MVC in Web Application Architecture

```mermaid
graph LR
    Browser["Browser Client\n(User Events)"] -->|"HTTP Request"| WebCtrl["Web Controller\n(HTTP Parsing, Validation)"]
    WebCtrl -->|"Form to Display"| WebView["Web View\n(Dynamic Page Generation)"]
    WebCtrl -->|"Update Request"| WebModel["Web Model\n(Business Logic & Database)"]
    WebModel -->|"Change Notification / Refresh"| WebView
    WebView -->|"HTTP Response"| Browser

    style WebModel fill:#e0f7fa,stroke:#00838f,stroke-width:2px
```

---

## 3. Layered Architecture Pattern

### 3.1 Generic 4-Layer Hierarchy

```mermaid
graph TD
    L4["Top Layer: User Interface"] --> L3["Layer 3: User Interface Management / Auth & Authorization"]
    L3 --> L2["Layer 2: Core Business Logic & Application Utilities"]
    L2 --> L1["Bottom Layer: System Support (OS, Database, Hardware Drivers)"]

    style L4 fill:#ffebee,stroke:#c62828,stroke-width:2px
    style L3 fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style L2 fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style L1 fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

### 3.2 Real-World Textbook Example: iLearn Digital Learning System

```mermaid
graph TD
    subgraph UI_Layer ["Layer 4: User Interface"]
        ILearnApp["iLearn App (Browser-Based UI)"]
    end

    subgraph Service_Layer ["Layer 3: Application Services"]
        Email["Email / Messaging"]
        VideoConf["Video Conferencing"]
        VLE["Virtual Learning Environment"]
        WordProc["Word Processing / Simulation"]
    end

    subgraph Utility_Layer ["Layer 2: Utility Services"]
        Auth["Authentication & Identity Mgmt"]
        Search["Search Engine"]
        GroupMgmt["Group Management"]
        Config["Configuration & Logging"]
    end

    subgraph Infrastructure_Layer ["Layer 1: System Support"]
        UserStore["User Database Storage"]
        AppStore["Application Storage"]
    end

    UI_Layer --> Service_Layer
    Service_Layer --> Utility_Layer
    Utility_Layer --> Infrastructure_Layer
```

---

## 4. Repository Architecture Pattern

In a **Repository Architecture**, components interact exclusively through a centralized data store rather than calling each other directly.

### 4.1 Real-World Textbook Example: Model-Driven IDE Architecture

```mermaid
graph TD
    UMLEditor["UML Editors"] --> Rep[(Central Project Repository)]
    CodeGenerators["Code Generators"] --> Rep
    PythonEditor["Python Editor"] --> Rep
    JavaEditor["Java Editor"] --> Rep
    DesignAnalyzer["Design Analyzer"] --> Rep
    ReportGenerator["Report Generator"] --> Rep

    Rep --> UMLEditor
    Rep --> CodeGenerators
    Rep --> PythonEditor
    Rep --> JavaEditor
    Rep --> DesignAnalyzer
    Rep --> ReportGenerator

    style Rep fill:#fff3e0,stroke:#e65100,stroke-width:3px
```

> [!NOTE]
> **Passive Repository vs. Blackboard Model:**
> *   **Passive Repository:** Components control execution and explicitly query/update the central database.
> *   **Blackboard Model (AI Systems):** The central data store is active. When new unstructured data arrives, it triggers matching specialist knowledge sources (components).

---

## 5. Client-Server Architecture Pattern

In a **Client-Server Architecture**, system functionality is organized into a set of network services delivered by independent servers to concurrent client applications.

### 5.1 Real-World Textbook Example: Film and Photo Library System

```mermaid
graph TD
    C1["Client 1 (Web Browser)"] --> Internet((Internet / Network))
    C2["Client 2 (Web Browser)"] --> Internet
    C3["Client 3 (Mobile App)"] --> Internet

    Internet --> WebServer["Web Server"]
    Internet --> CatServer["Catalog Server\n(Film & Photo Metadata)"]
    Internet --> VidServer["Video Server\n(Streaming & Compression)"]
    Internet --> PicServer["Picture Server\n(High-Res Image Store)"]

    CatServer --> DB[(Catalog Database)]
    VidServer --> VidStore[(Film Store)]
    PicServer --> PhotoStore[(Photo Store)]

    style CatServer fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style VidServer fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style PicServer fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

---

## 6. Pipe and Filter Architecture Pattern

The **Pipe and Filter Pattern** models system execution as a chain of discrete data transformation components (**filters**) connected by data streams (**pipes**).

### 6.1 Real-World Textbook Example: Invoice Processing System

```mermaid
graph LR
    InvDB["[Invoices & Payments]"] --> ReadInv["Filter 1:\nRead Issued Invoices"]
    ReadInv -->|"Pipes"| IdPay["Filter 2:\nIdentify Payments"]
    IdPay -->|"Pipes"| FindDue["Filter 3:\nFind Payments Due"]
    
    IdPay -->|"Paid Invoices"| IssueRec["Filter 4:\nIssue Receipts"]
    FindDue -->|"Unpaid Invoices"| IssueRem["Filter 5:\nIssue Payment Reminders"]

    IssueRec --> Receipts["[Customer Receipts]"]
    IssueRem --> Reminders["[Overdue Reminders]"]

    style ReadInv fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style IdPay fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style FindDue fill:#e0f7fa,stroke:#00838f,stroke-width:2px
```

> [!WARNING]
> **Interactive GUI Limitation:** Pipe and filter systems are ideal for batch and stream processing, but are poorly suited for interactive GUI applications due to complex event-driven mouse/keyboard input streams.

---

## 7. Solved Practical Exam Problem

### Problem Statement
> **Exam Question (10 Marks):**
> *An engineering team is building a **National Healthcare Analytics Platform**. The platform must:*
> 1. *Allow medical practitioners to query patient records over the Internet using web browsers.*
> 2. *Enable data science teams to run weekly batch ETL jobs that transform raw hospital logs into anonymized research summaries.*
> 3. *Store all national health data in a central, highly secure, version-controlled vault accessible by research tools.*
>
> **Tasks:**
> 1. Recommend the most appropriate architectural pattern for each of the 3 system requirements above.
> 2. Draw a structural diagram for the **Repository Architecture** requirement.
> 3. Compare **Layered Architecture** and **Client-Server Architecture** in terms of advantages, disadvantages, and ideal use cases.

---

### Solution

#### Task 1: Architectural Pattern Recommendations
1.  **Web Browser Querying:** **Client-Server / MVC Architecture**. Allows distributed web clients to query centralized catalog and patient servers via HTTP without local database overhead.
2.  **Weekly Batch ETL Transformation:** **Pipe and Filter Architecture**. Ideal for batch sequential transformation workflows (Extracting logs $\rightarrow$ Anonymizing patient IDs $\rightarrow$ Computing summaries $\rightarrow$ Generating reports).
3.  **Centralized Secure Data Vault:** **Repository Architecture**. Ensures all research tools access an integrated, version-controlled central data model with unified backup and access controls.

#### Task 2: Repository Architecture Diagram for Healthcare Data Vault

```mermaid
graph TD
    LogTool["Hospital Log Importer"] --> CentralVault[(Central National Health Vault)]
    ETLTool["Batch Analytics Filter"] --> CentralVault
    ResearcherUI["Researcher Query Tool"] --> CentralVault
    AuditTool["Security Audit Engine"] --> CentralVault

    CentralVault --> LogTool
    CentralVault --> ETLTool
    CentralVault --> ResearcherUI
    CentralVault --> AuditTool

    style CentralVault fill:#fff3e0,stroke:#e65100,stroke-width:3px
```

#### Task 3: Layered vs. Client-Server Architectural Comparison

| Comparison Dimension | Layered Architecture | Client-Server Architecture |
| :--- | :--- | :--- |
| **Primary Focus** | Conceptual organization and separation of concerns within an application. | Distribution of runtime components across networked hardware machines. |
| **Communication** | Direct method calls between adjacent vertical layers. | Remote Procedure Calls (RPC) / HTTP request-reply protocols over networks. |
| **Key Advantage** | High maintainability and easy layer replacement (e.g., swapping database layers). | High scalability and distribution; servers can be added or upgraded transparently. |
| **Key Disadvantage** | Multilevel interpretation overhead can reduce runtime performance. | Network latency and vulnerability to Single Point of Failure (DoS attacks). |
| **Ideal Use Case** | Complex enterprise applications requiring multi-level security and OS portability. | Multi-user web applications, cloud services, and video streaming platforms. |


<div class="page-break"></div>

# Application Architectures
*(Based on Ian Sommerville, "Software Engineering" - Chapter 6, Section 6.4)*

**Application Architectures** describe the generic structure and organization of a particular class of business or domain software systems (such as ERP systems, banking transaction processors, or compilers).

---

## 1. Fundamentals of Application Architectures

### 1.1 Five Uses of Application Architecture Models
Software architects use generic application architectures in 5 major ways:
1.  **As a Starting Point for Design:** Specializing a generic domain template for a specific application being built.
2.  **As a Design Checklist:** Verifying that a proposed custom architecture is consistent with industry-standard practices.
3.  **As a Work Organization Tool:** Dividing system components into stable structural modules that separate engineering teams can build in parallel.
4.  **As a Reuse Assessment Tool:** Evaluating whether off-the-shelf commercial components match required system structures.
5.  **As a Shared Vocabulary:** Providing standardized terminology for discussing application designs with stakeholders.

---

## 2. Transaction Processing Systems (TPS)

**Transaction Processing Systems (TPS)** are database-centered applications that process asynchronous user requests to query or modify information in a central database.

### 2.1 Concept of a Database Transaction
*   A **transaction** is a sequence of operations treated as a single **atomic unit** (All-or-Nothing execution).
*   If any single step fails, the entire transaction is rolled back so database integrity is never compromised.

### 2.2 Conceptual TPS Structure

```mermaid
graph LR
    IO["I/O Processing\n(UI / Request capture)"] --> AppLogic["Application Logic\n(Business validation)"]
    AppLogic --> TransMgr["Transaction Manager\n(ACID & Rollback control)"]
    TransMgr --> DB[(Database)]

    style AppLogic fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style TransMgr fill:#fff3e0,stroke:#e65100,stroke-width:2px
```

---

### 2.3 Real-World Textbook Example: ATM Software Architecture

An ATM processing pipeline separates operations into Input, Process, and Output stages:

```mermaid
graph TD
    subgraph Input_Stage ["1. Input Stage (ATM Hardware)"]
        GetAcc["Get Customer Account ID"] --> ValCard["Validate Card"] --> SelServ["Select Service"]
    end

    subgraph Process_Stage ["2. Process Stage (Bank Server)"]
        QueryAcc["Query Account Balance"] --> UpAcc["Update Account Balance"]
    end

    subgraph Output_Stage ["3. Output Stage (ATM Hardware)"]
        DispCash["Dispense Cash"] --> RetCard["Return Card"] --> PrintRec["Print Details"]
    end

    Input_Stage --> Process_Stage
    Process_Stage --> Output_Stage
    Process_Stage <--> BankDB[(Bank Database)]

    style Process_Stage fill:#e0f7fa,stroke:#00838f,stroke-width:2px
```

---

## 3. Information Systems Architectures

**Information Systems** are layered web-based applications providing controlled access to shared data stores (e.g., healthcare records, library catalogs, e-commerce stores).

### 3.1 Generic 4-Layer Information System Model

```mermaid
graph TD
    L4["Layer 4: User Interface (Web Browser)"] --> L3["Layer 3: User Communications (Login, Role Checking, Data Validation)"]
    L3 --> L2["Layer 2: Information Retrieval & Modification (Business Logic, Security, Reports)"]
    L2 --> L1["Layer 1: Transaction Management & Database Storage"]

    style L4 fill:#ffebee,stroke:#c62828,stroke-width:2px
    style L3 fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style L2 fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style L1 fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

---

### 3.2 Real-World Textbook Example: Mentcare Information System Architecture

```mermaid
graph TD
    subgraph Layer4 ["Layer 4: User Interface"]
        UI["Web Browser"]
    end

    subgraph Layer3 ["Layer 3: User Communications"]
        Login["Login Component"]
        RoleCheck["Role Checking"]
        FormMgr["Form & Menu Manager"]
        DataVal["Data Validation"]
    end

    subgraph Layer2 ["Layer 2: Information Retrieval & Management"]
        SecMgmt["Security Management"]
        PatientInfo["Patient Info Manager"]
        ReportGen["Report Generator"]
        DataImpExp["Data Import & Export"]
    end

    subgraph Layer1 ["Layer 1: Database & Transactions"]
        TransMgr["Transaction Management"]
        PatientDB[(Patient Database)]
    end

    Layer4 --> Layer3
    Layer3 --> Layer2
    Layer2 --> Layer1
```

---

## 4. Language Processing Systems

**Language Processing Systems** translate instructions expressed in a formal language (such as Java, Python, or SQL) into an internal representation or executable machine code.

### 4.1 Generic Language Processing Pipeline

```mermaid
graph LR
    Src["Source Code Instructions"] --> Trans["Translator\n(Syntax & Semantics Check)"]
    Trans --> AbsMach["Abstract Machine Instructions"]
    AbsMach --> Interp["Interpreter\n(Fetch & Execute Loop)"]
    Interp --> Out["Execution Results"]

    style Trans fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style Interp fill:#fff3e0,stroke:#e65100,stroke-width:2px
```

---

### 4.2 The 6 Core Compiler Components
1.  **Lexical Analyzer:** Converts source code character streams into internal tokens.
2.  **Symbol Table:** Central repository storing identifier names, types, and scopes.
3.  **Syntax Analyzer:** Checks syntax against language grammar and builds an **Abstract Syntax Tree (AST)**.
4.  **Abstract Syntax Tree (AST):** Internal tree representation of program structure.
5.  **Semantic Analyzer:** Type-checks the AST against the symbol table for logical consistency.
6.  **Code Generator:** Walks the AST to generate target machine code.

---

### 4.3 Repository-Based vs. Pipe & Filter Compiler Architectures

#### 1. Repository-Based Compiler Architecture (For Interactive IDEs)

```mermaid
graph TD
    Lex["Lexical Analyzer"] --> Rep[(Symbol Table & AST Repository)]
    Syn["Syntax Analyzer"] --> Rep
    Sem["Semantic Analyzer"] --> Rep
    Format["Program Formatter"] --> Rep
    Editor["Syntax Editor"] --> Rep
    CodeG["Code Generator"] --> Rep

    Rep --> Lex
    Rep --> Syn
    Rep --> Sem
    Rep --> Format
    Rep --> Editor
    Rep --> CodeG

    style Rep fill:#fff3e0,stroke:#e65100,stroke-width:3px
```

*   *Advantage:* Ideal for interactive IDEs (e.g., VS Code, Eclipse) where typing in the editor instantly updates syntax highlighting, error checking, and code completion.

#### 2. Pipe and Filter Compiler Architecture (For Batch Compilers)

```mermaid
graph LR
    Src["Source File"] --> Lex["Filter 1:\nLexical Analysis"]
    Lex -->|"Pipes"| Syn["Filter 2:\nSyntactic Analysis"]
    Syn -->|"Pipes"| Sem["Filter 3:\nSemantic Analysis"]
    Sem -->|"Pipes"| CodeG["Filter 4:\nCode Generation"]
    CodeG --> Exec["Executable Machine Code"]

    Lex <--> SymTab[(Shared Symbol Table)]
    Syn <--> SymTab
    Sem <--> SymTab
    CodeG <--> SymTab

    style Lex fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style Syn fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style Sem fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style CodeG fill:#e0f7fa,stroke:#00838f,stroke-width:2px
```

*   *Advantage:* Ideal for batch command-line compilation (e.g., `gcc` or `javac`) where source files are compiled sequentially without user interaction.

---

## 5. Solved Practical Exam Problem

### Problem Statement
> **Exam Question (10 Marks):**
> *An engineering team is developing a **Smart Contract Compiler & IDE Environment** for blockchain applications.*
>
> **Tasks:**
> 1. List the 5 ways software engineers use Application Architectures.
> 2. Explain the 6 core components of a compiler pipeline.
> 3. Compare **Repository-Based Compiler Architecture** and **Pipe & Filter Compiler Architecture**, explaining why an interactive IDE requires the Repository model.

---

### Solution

#### Task 1: 5 Uses of Application Architectures
1.  **Design Starting Point:** Provides a pre-tested structural template to build upon.
2.  **Design Checklist:** Ensures consistency with standard domain architectural patterns.
3.  **Work Organization:** Enables parallel component development across engineering teams.
4.  **Reuse Assessment:** Identifies opportunities for incorporating existing commercial off-the-shelf tools.
5.  **Shared Vocabulary:** Standardizes terminology across technical and non-technical stakeholders.

#### Task 2: 6 Core Compiler Pipeline Components
1.  **Lexical Analyzer:** Converts raw source code text into clean lexical tokens.
2.  **Symbol Table:** Shared dictionary storing variable names, data types, and scope.
3.  **Syntax Analyzer:** Verifies program grammar and constructs an Abstract Syntax Tree (AST).
4.  **Abstract Syntax Tree (AST):** Hierarchical tree representation of program logic.
5.  **Semantic Analyzer:** Verifies type safety and semantic rules using AST and symbol table.
6.  **Code Generator:** Translates verified AST into target bytecode or machine instructions.

#### Task 3: Repository vs. Pipe & Filter Compiler Architecture Comparison

| Dimension | Repository Compiler Architecture | Pipe & Filter Compiler Architecture |
| :--- | :--- | :--- |
| **Data Sharing** | Tools share data through a central Symbol Table & AST repository. | Data flows sequentially from filter to filter via text/binary streams. |
| **Interactivity** | **High.** Editor, linters, and formatters react instantly to code changes. | **Low.** Designed for non-interactive batch compilation from command line. |
| **Tool Integration** | Easy to attach new tools (e.g., refactoring engine) to the central repository. | Difficult to attach interactive tools because changes must flow through the full pipe chain. |
| **Why IDEs Need Repository:** | In an IDE, when a developer types a character, the **Syntax Editor** must instantly update error squiggles and auto-completion hints. A Pipe & Filter architecture would require re-running the entire sequential batch compilation pipeline for every keystroke, which is too slow and inefficient. |


<div class="page-break"></div>

# Object-Oriented Design Using the UML
*(Based on Ian Sommerville, "Software Engineering" - Chapter 7, Section 7.1)*

**Software design and implementation** is the stage in the software engineering process at which an executable software system is developed. Software design is the creative activity of identifying components and their relationships based on requirements; implementation realizes that design as executable programs.

---

## 1. Fundamentals of Object-Oriented Design

### 1.1 "Build vs. Buy" Implementation Decisions
An early critical implementation decision is whether to **build** custom software from scratch or **buy** off-the-shelf configurable application packages (e.g., commercial medical records or ERP packages).
*   *Advantage of Buying:* Faster deployment, lower cost, and proven reliability.
*   *Design Impact:* Focuses on configuring system parameters rather than designing object classes and sequence interactions.

---

### 1.2 The 5 Stages of the Object-Oriented Design Process

```mermaid
graph TD
    S1["1. Understand & Define System Context & External Interactions"] --> S2["2. Design System Architecture"]
    S2 --> S3["3. Identify Principal System Objects"]
    S3 --> S4["4. Develop Structural & Dynamic Design Models"]
    S4 --> S5["5. Specify Component Interfaces"]

    style S1 fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style S2 fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style S3 fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
    style S4 fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px
    style S5 fill:#ffebee,stroke:#c62828,stroke-width:2px
```

---

## 2. Stage 1: System Context and External Interactions

Developing an understanding of the relationship between the target software system and its environment is essential for establishing system boundaries and communication interfaces.

### 2.1 System Context Model (Structural Perspective)
Demonstrates external systems that interact with the system being designed.

#### Wilderness Weather Station Context Model:

```mermaid
graph TD
    ControlSys["1 Control System"] --- WeatherStation["1..n Weather Stations"]
    SatSys["1 Satellite"] --- WeatherStation
    WeatherInfoSys["1 Weather Information System"] --- WeatherStation

    style WeatherStation fill:#e0f7fa,stroke:#00838f,stroke-width:3px
```

---

### 2.2 Interaction Model (Dynamic Perspective)
Uses UML Use Cases to specify how external actors (users or other systems) interact with the system.

#### Weather Station Use Case Model:

```mermaid
graph LR
    WIS(("Weather Information System")) --> RW["Report weather"]
    WIS --> RS["Report status"]

    CS(("Control System")) --> Restart["Restart"]
    CS --> Shutdown["Shutdown"]
    CS --> Reconfig["Reconfigure"]
    CS --> PS["Powersave"]
    CS --> RC["Remote control"]

    style RW fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style RS fill:#e0f7fa,stroke:#00838f,stroke-width:2px
```

---

### 2.3 Structured Use Case Description Template

| Field Name | Description Content |
| :--- | :--- |
| **System** | Weather Station |
| **Use Case** | **Report weather** |
| **Actors** | Weather Information System, Weather Station |
| **Data** | Summary of weather data collected from instruments over the collection period: max, min, avg ground & air temperatures; max, min, avg air pressures; max, min, avg wind speeds; total rainfall; wind direction sampled at 5-minute intervals. |
| **Stimulus** | Weather Information System establishes a satellite communication link and requests data transmission. |
| **Response** | Summarized weather data is sent to the Weather Information System. |
| **Comments** | Weather stations report once per hour by default, but frequency can be modified remotely. |

---

## 3. Stage 2: Architectural Design

Once external interactions are defined, major software subsystems and their communications are structured using architectural patterns.

### 3.1 Weather Station Subsystem Architecture ("Listener Bus" Model)

```mermaid
graph TD
    subgraph WeatherStation ["Weather Station System"]
        Bus["Communication Link (Message Bus)"]
        
        Comms["«subsystem»\nCommunications"] <--> Bus
        DataColl["«subsystem»\nData Collection"] <--> Bus
        ConfigMgr["«subsystem»\nConfiguration Manager"] <--> Bus
        FaultMgr["«subsystem»\nFault Manager"] <--> Bus
        PowerMgr["«subsystem»\nPower Manager"] <--> Bus
        Inst["«subsystem»\nInstruments"] <--> Bus
    end

    style Bus fill:#fff3e0,stroke:#e65100,stroke-width:3px
```

> [!NOTE]
> **Key Benefit of the Listener Architecture:**
> Subsystems communicate by broadcasting messages over a shared infrastructure. Senders do not need to know the specific addresses of receivers, allowing subsystems to be reconfigured or swapped independently.

---

### 3.2 Data Collection Subsystem (Producer-Consumer Pattern)

```mermaid
graph LR
    Rec["Receiver"] --> DataColl["Data Collection"]
    DataColl --> Trans["Transmitter"]
    DataColl <--> WeatherDataObj["WeatherData Object\n(Encapsulates instrument data)"]

    style WeatherDataObj fill:#e0f7fa,stroke:#00838f,stroke-width:2px
```

---

## 4. Stage 3: Object Class Identification

### 4.1 Three Classical Approaches for Object Identification

```mermaid
graph TD
    Approach1["1. Grammatical Analysis\n(Nouns = Objects/Attributes\nVerbs = Operations/Methods)"] --> Identification["Object Class Identification"]
    Approach2["2. Tangible Entities\n(Hardware, Roles, Events,\nLocations, Organizations)"] --> Identification
    Approach3["3. Scenario-Based Analysis\n(CRC Cards & Use Case Walkthroughs)"] --> Identification

    style Identification fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

1.  **Grammatical Analysis (Abbott 1983):** Analyzes natural language system specifications. Nouns represent potential objects or attributes; verbs represent operations or methods.
2.  **Tangible Application Entities (Wirfs-Brock 1990):** Identifies real-world hardware devices, user roles, physical locations, and business events.
3.  **Scenario-Based Analysis (Beck & Cunningham 1989):** Walkthroughs of user scenarios identify required object responsibilities and collaborations (Class-Responsibility-Collaboration / CRC cards).

---

### 4.2 Weather Station Object Classes

```mermaid
classDiagram
    class WeatherStation {
        +String identifier
        +reportWeather()
        +reportStatus()
        +powerSave(instruments)
        +remoteControl(commands)
        +reconfigure(commands)
        +restart(instruments)
        +shutdown(instruments)
    }

    class WeatherData {
        +double[] airTemperatures
        +double[] groundTemperatures
        +double[] windSpeeds
        +String[] windDirections
        +double[] pressures
        +double rainfall
        +collect()
        +summarize()
    }

    class GroundThermometer {
        +String gt_Ident
        +double temperature
        +get()
        +test()
    }

    class Anemometer {
        +String an_Ident
        +double windSpeed
        +String windDirection
        +get()
        +test()
    }

    class Barometer {
        +String bar_Ident
        +double pressure
        +double height
        +get()
        +test()
    }
```

*   `WeatherStation`: Provides the primary environmental interface executing use case commands.
*   `WeatherData`: Encapsulates collected raw data arrays and computes summarized reports.
*   `GroundThermometer`, `Anemometer`, `Barometer`: Domain objects mapping directly to physical hardware instruments.

---

## 5. Stage 4: Design Models (Structural and Dynamic)

Design models bridge high-level requirements and actual code implementation.

| Model Category | UML Diagram Type | Purpose |
| :--- | :--- | :--- |
| **Structural Models** | Subsystem (Package) Diagrams, Class Diagrams | Shows static component decomposition, generalization (inheritance), and composition. |
| **Dynamic Models** | Sequence Diagrams, State Machine Diagrams | Shows expected runtime message calls, activations, and object state transitions. |

---

### 5.1 Dynamic Sequence Model (Data Collection Workflow)

```mermaid
%%{init: { 'theme': 'base', 'themeVariables': { 'primaryColor': '#e0f7fa', 'primaryTextColor': '#004d40', 'primaryBorderColor': '#00838f', 'lineColor': '#651fff', 'lineTextColor': '#c2185b' } } }%%
sequenceDiagram
    autonumber
    actor WIS as Weather Info System
    participant Sat as :SatComms
    participant WS as :WeatherStation
    participant CL as :Commslink
    participant WD as :WeatherData

    WIS->>Sat: request (report)
    Sat-->>WIS: acknowledge
    Sat->>WS: reportWeather ()
    WS->>CL: get (summary)
    activate CL
    CL->>WD: summarize ()
    activate WD
    WD-->>CL: summary data
    deactivate WD
    CL-->>WS: reply (report)
    deactivate CL
    WS->>Sat: send (report)
    Sat-->>WS: acknowledge
```

---

### 5.2 Dynamic State Machine Model (Weather Station Operational States)

```mermaid
%%{init: { 'theme': 'base', 'themeVariables': { 'primaryColor': '#fff3e0', 'primaryTextColor': '#e65100', 'primaryBorderColor': '#fb8c00', 'lineColor': '#651fff', 'lineTextColor': '#b71c1c' } } }%%
stateDiagram-v2
    [*] --> Shutdown
    
    Shutdown : Shutdown State
    Running : Running State
    Configuring : Configuring State
    Collecting : Collecting Data
    Summarizing : Summarizing Data
    Transmitting : Transmitting Data
    Testing : Testing Instruments
    Controlled : Controlled Operation

    Shutdown --> Running : restart()
    Shutdown --> Configuring : reconfigure() / powerSave()
    Configuring --> Shutdown : configuration done

    Running --> Shutdown : shutdown()
    Running --> Controlled : remoteControl()
    Running --> Testing : reportStatus()
    Running --> Summarizing : reportWeather()
    Running --> Collecting : clock signal

    Testing --> Running : test complete
    Collecting --> Running : collection done
    Summarizing --> Transmitting : summary complete
    Transmitting --> Running : transmission done
```

---

## 6. Stage 5: Interface Specification

Interface design specifies the signatures and operational semantics of services without exposing internal data representations.

> [!IMPORTANT]
> **Interface Design Rule:**
> Do **NOT** include attributes in interface specifications. Hiding data representation allows internal storage structures (e.g., changing an array to a linked list) to be modified without breaking client components.

```mermaid
classDiagram
    class Reporting {
        <<interface>>
        +weatherReport(WS_Ident) Wreport
        +statusReport(WS_Ident) Sreport
    }

    class RemoteControl {
        <<interface>>
        +startInstrument(instrument) iStatus
        +stopInstrument(instrument) iStatus
        +collectData(instrument) iStatus
        +provideData(instrument) String
    }
```

*   `Reporting` Interface: Exposes public methods for fetching weather summaries and diagnostic status reports.
*   `RemoteControl` Interface: Exposes fine-grained hardware management commands.

---

## 7. Solved Practical Exam Problem

### Problem Statement
> **Exam Question (10 Marks):**
> *An engineering firm is designing an **Autonomous Environmental Drone Fleet** for wildfire monitoring.*
>
> **Tasks:**
> 1. List the 5 stages of the Object-Oriented Design process.
> 2. Detail the 3 classical approaches for identifying object classes from system requirements.
> 3. Draw a complete UML Sequence Diagram showing interaction between `ControlCenter`, `DroneInterface`, `FlightController`, and `SensorPayload` objects during a "Fetch Telemetry" request.

---

### Solution

#### Task 1: 5 Stages of the Object-Oriented Design Process
1.  **System Context & External Interactions:** Establish system boundaries and external actor interfaces.
2.  **Architectural Design:** Structure high-level subsystems using architectural patterns.
3.  **Object Class Identification:** Discover domain entities, attributes, and operations.
4.  **Design Models Development:** Construct structural (class/package) and dynamic (sequence/state) models.
5.  **Interface Specification:** Formally define public method signatures with `«interface»` abstractions.

#### Task 2: 3 Classical Approaches for Object Identification
1.  **Grammatical Analysis:** Analyze natural language requirements (Nouns $\rightarrow$ Objects/Attributes, Verbs $\rightarrow$ Operations).
2.  **Tangible Entity Analysis:** Identify physical hardware components (drones, thermal cameras, GPS receivers), user roles, and domain events.
3.  **Scenario-Based Analysis:** Use CRC cards and use case walkthroughs to identify object responsibilities and collaborations.

#### Task 3: UML Sequence Diagram for Drone Telemetry Fetch

```mermaid
%%{init: { 'theme': 'base', 'themeVariables': { 'primaryColor': '#e0f7fa', 'primaryTextColor': '#004d40', 'primaryBorderColor': '#00838f', 'lineColor': '#651fff', 'lineTextColor': '#c2185b' } } }%%
sequenceDiagram
    autonumber
    actor CC as Control Center
    participant DI as :DroneInterface
    participant FC as :FlightController
    participant SP as :SensorPayload

    CC->>DI: requestTelemetry (droneID)
    activate DI
    DI-->>CC: request acknowledged
    DI->>FC: getFlightStatus ()
    activate FC
    FC->>SP: sampleThermalSensors ()
    activate SP
    SP-->>FC: sensor readings
    deactivate SP
    FC-->>DI: compiled telemetry
    deactivate FC
    DI->>CC: transmitTelemetryData (droneID, telemetry)
    deactivate DI
```


<div class="page-break"></div>

# Unit 2: Exam Questions & Answers Guide
*(System Modeling, Architectural Design, Architectural Patterns & Application Architectures)*

This guide provides concise, high-scoring answers to typical 2-mark, 5-mark, and 10-mark university examination questions for Unit 2.

---

## Part A: 2-Mark Short Questions & Answers

### Q1. What is System Modeling?
**Answer:** System modeling is the process of developing abstract graphical models of a software system (primarily using UML diagram types) to present different perspectives or views of the system during requirements engineering, design, and documentation.

### Q2. Distinguish between System Abstraction and System Representation.
**Answer:**
*   **Abstraction:** Deliberately simplifies a system by omitting minor details to highlight salient characteristics (e.g., a system architecture diagram).
*   **Representation:** Preserves *all* original information without omitting detail (e.g., translating code from Java to C#).

### Q3. List the 4 system modeling perspectives and their associated UML diagrams.
**Answer:**
1.  **External Perspective:** Context Diagrams, Activity Diagrams.
2.  **Interaction Perspective:** Use Case Diagrams, Sequence Diagrams.
3.  **Structural Perspective:** Class Diagrams, Component Diagrams.
4.  **Behavioral Perspective:** State Machine Diagrams, Activity Diagrams.

### Q4. Differentiate between Generalization and Aggregation in UML Class Diagrams.
**Answer:**
*   **Generalization ($\triangle$):** An inheritance ("is-a") relationship where a subclass inherits attributes/methods from a general superclass.
*   **Aggregation ($\diamond$):** A whole-part ("has-a") relationship where a composite object contains component objects.

### Q5. What is a Superstate in UML State Machine Diagrams?
**Answer:** A Superstate is a high-level state box that encapsulates a cluster of separate sub-states to prevent state explosion and hide implementation complexity on high-level diagrams.

### Q6. Define the three levels of models in Model-Driven Architecture (MDA).
**Answer:**
1.  **CIM (Computation-Independent Model):** High-level business domain model.
2.  **PIM (Platform-Independent Model):** System operation model independent of execution platform.
3.  **PSM (Platform-Specific Model):** Model transformed for a specific target platform (e.g., J2EE, .NET).

### Q7. Define an Architectural Pattern.
**Answer:** An Architectural Pattern is a stylized, abstract description of tried-and-tested software organizational practice that has been successfully used across different systems and environments.

### Q8. What is a Database Transaction?
**Answer:** A database transaction is a sequence of operations treated as a single **atomic unit** (All-or-Nothing execution). If any operation fails, the transaction is rolled back to preserve database consistency.

---

## Part B: 5-Mark Medium Questions & Answers

### Q9. Explain the 7 mandatory symbols used in drawing UML Activity Diagrams.
**Answer:**
1.  **Initial Node ($\bullet$):** Solid black dot marking process start.
2.  **Activity Box:** Rounded rectangle representing a process step.
3.  **Control Flow Arrow ($\rightarrow$):** Direction of execution flow.
4.  **Decision Diamond ($\diamond$):** Branching logic annotated with `[Guard Conditions]`.
5.  **Fork Bar (1 in, $N$ out):** Splits control flow into parallel/concurrent activities.
6.  **Join Bar ($N$ in, 1 out):** Synchronization point waiting for all parallel activities to finish.
7.  **Final Node ($\odot$):** Bullseye dot marking process completion.

### Q10. Describe how Non-Functional Requirements (NFRs) dictate architectural design choices.
**Answer:**
1.  **Performance:** Co-locate critical operations in a small number of **large components** to eliminate network communication latency.
2.  **Security:** Implement a **Layered (Onion) Structure** protecting core assets in innermost layers.
3.  **Safety:** Co-locate safety-critical operations in a single small component for easy validation and emergency shutdown.
4.  **Availability:** Use **redundant components** for zero-downtime hot-swapping.
5.  **Maintainability:** Use **fine-grained, decoupled components** separating data producers from consumers.

### Q11. Explain Kruchten's 4+1 View Model of Software Architecture.
**Answer:**
1.  **Logical View:** Shows key system abstractions as object classes representing requirements entities.
2.  **Process View:** Shows interacting runtime processes/threads used to evaluate performance and availability.
3.  **Development View:** Shows software breakdown into modules/packages for developers and programming teams.
4.  **Physical View:** Shows hardware topology and deployment of software components across physical nodes.
5.  **+1 Use Cases / Scenarios:** Binds and validates all 4 views using unified user scenarios.

### Q12. Explain the 6 core components of a programming language Compiler Pipeline.
**Answer:**
1.  **Lexical Analyzer:** Converts raw source code characters into lexical tokens.
2.  **Symbol Table:** Central repository storing variable/class names, data types, and scopes.
3.  **Syntax Analyzer:** Checks program grammar and builds an Abstract Syntax Tree (AST).
4.  **Abstract Syntax Tree (AST):** Internal tree representation of program logic.
5.  **Semantic Analyzer:** Type-checks the AST against the symbol table for logical consistency.
6.  **Code Generator:** Walks the AST to generate target machine code.

---

## Part C: 10-Mark Comprehensive Questions & Answers

### Q13. Draw and explain the UML Sequence Diagram for the Mentcare "Transfer Data" use case, detailing `alt` conditional frames and dynamic object creation.
**Answer:**

```mermaid
%%{init: { 'theme': 'base', 'themeVariables': { 'primaryColor': '#e0f7fa', 'primaryTextColor': '#004d40', 'primaryBorderColor': '#00838f', 'lineColor': '#651fff', 'lineTextColor': '#c2185b' } } }%%
sequenceDiagram
    autonumber
    actor Rec as Medical Receptionist
    participant P as P: PatientInfo
    participant DB as D: Mentcare-DB
    participant Auth as AS: Authorization
    participant PRS as PRS: System

    Rec->>PRS: login ()
    activate PRS
    PRS-->>Rec: ok

    alt [sendInfo]
        Rec->>P: updateInfo ()
        activate P
        P->>Auth: authorize (TF, UID)
        activate Auth
        Auth-->>P: authorization
        deactivate Auth
        P->>PRS: updatePRS (UID)
        PRS->>DB: update (PID)
        DB-->>PRS: update OK
        PRS-->>Rec: Message (OK)
        deactivate P
    else [sendSummary]
        Rec->>P: UpdateSummary ()
        activate P
        P->>Auth: authorize (TF, UID)
        activate Auth
        Auth-->>P: authorization
        deactivate Auth
        P->>DB: summarize (UID)
        activate DB
        create participant Summary as :Summary
        DB->>Summary: create ()
        Summary-->>DB: summary instance
        DB->>PRS: update (PID)
        deactivate DB
        PRS-->>Rec: Message (OK)
        deactivate P
    end

    Rec->>PRS: logout ()
    deactivate PRS
```

#### Detailed Workflow Breakdown:
1.  **Authentication (`1-2`):** Receptionist logs into the national PRS system.
2.  **`alt` Fragment ([sendInfo] vs [sendSummary]):**
    *   *Branch 1 (`sendInfo`):* Authorizes user and directly transfers updated patient contact info to PRS.
    *   *Branch 2 (`sendSummary`):* Authorizes user, invokes `summarize(UID)`, dynamically instantiates a new `:Summary` object (`create`), and pushes summary data to PRS.
3.  **Termination (`16`):** Receptionist receives confirmation message and logs out.

---

### Q14. Compare all 5 core Architectural Patterns (MVC, Layered, Repository, Client-Server, Pipe & Filter) in terms of structure, advantages, disadvantages, and ideal applications.
**Answer:**

| Pattern Name | Core Structure | Advantages | Disadvantages | Ideal Application |
| :--- | :--- | :--- | :--- | :--- |
| **Model-View-Controller (MVC)** | Decouples **Model** (Data), **View** (UI), and **Controller** (Events). | Data and representation change independently; multiple views supported. | Code complexity for simple apps. | Web apps, GUI interfaces. |
| **Layered Architecture** | Stacked vertical functional layers (UI $\rightarrow$ Logic $\rightarrow$ System). | Supports incremental development and multi-platform portability. | Multi-layer interpretation overhead. | Enterprise software, OS design, security systems. |
| **Repository** | Central passive data store accessed by independent tools. | Independent tools; unified central backup. | Single point of failure; hard schema locking. | IDEs, CAD tools, Command & Control. |
| **Client-Server** | Network services delivered by servers to concurrent clients. | Distributed processing; transparent server upgrades. | Network latency; DoS vulnerability; single point of failure. | Web applications, video streaming libraries. |
| **Pipe and Filter** | Data flows through sequential transformation components (**filters**). | Easy to understand; transformation reuse; matches business flows. | Data parsing overhead; unsuited for interactive GUIs. | Batch processing, billing systems, ETL pipelines. |

---

### Q15. Explain the architecture of the Mentcare Layered Information System and detail the function of components at each layer.
**Answer:**

```mermaid
graph TD
    subgraph Layer4 ["Layer 4: User Interface"]
        UI["Web Browser Interface"]
    end

    subgraph Layer3 ["Layer 3: User Communications"]
        Login["Login Component"]
        RoleCheck["Role Checking"]
        FormMgr["Form & Menu Manager"]
        DataVal["Data Validation"]
    end

    subgraph Layer2 ["Layer 2: Information Retrieval & Management"]
        SecMgmt["Security Management"]
        PatientInfo["Patient Information Manager"]
        ReportGen["Report Generator"]
        DataImpExp["Data Import & Export"]
    end

    subgraph Layer1 ["Layer 1: Database & Transactions"]
        TransMgr["Transaction Management"]
        PatientDB[(Patient Database)]
    end

    Layer4 --> Layer3
    Layer3 --> Layer2
    Layer2 --> Layer1
```

#### Layer Responsibilities:
1.  **Layer 4 (User Interface):** Browser-based interface displaying forms, menus, and patient reports to medical staff.
2.  **Layer 3 (User Communications):** Handles user login, role-based access control (ensuring doctors see medical data while receptionists see contact info), menu navigation, and input validation.
3.  **Layer 2 (Information Retrieval & Management):** Core business logic implementing patient creation/updating, security policy enforcement, management report generation, and data import/export with external systems.
4.  **Layer 1 (Database & Transactions):** Commercial database management system providing persistent data storage and ACID transaction management.

---

### Q16. Explain the 4 essential elements of a Design Pattern according to GoF and describe the Observer Pattern with a UML Class Diagram.
**Answer:**
1.  **4 Essential Elements (GoF):**
    *   **Pattern Name:** Standardized reference handle (e.g., *Observer*).
    *   **Problem Description:** Motivation and applicability criteria explaining when to apply the pattern.
    *   **Solution Description:** Abstract template of component classes, roles, and interactions.
    *   **Statement of Consequences:** Results, trade-offs, and side effects of applying the pattern.

2.  **Observer Pattern Structure:**

```mermaid
classDiagram
    class Subject {
        +Attach(Observer)
        +Detach(Observer)
        +Notify()
    }
    class Observer {
        <<interface>>
        +Update()
    }
    class ConcreteSubject {
        +getState()
        +subjectState
    }
    class ConcreteObserver {
        +Update()
        +observerState
    }

    Subject <|-- ConcreteSubject
    Observer <|-- ConcreteObserver
    Subject "1" --> "*" Observer : observers
```

*   **Mechanism:** `ConcreteSubject` holds data. When state changes, `Notify()` invokes `Update()` on all registered `ConcreteObserver` instances, keeping displays synchronized without tight coupling.

---

### Q17. Compare the 4 levels of Software Reuse and detail the 4 core activities of Configuration Management.
**Answer:**

#### Part 1: Four Levels of Software Reuse
1.  **Abstraction Level:** Reusing conceptual design knowledge (Design & Architectural Patterns).
2.  **Object Level:** Directly reusing classes and methods from programming libraries (e.g., `java.util`).
3.  **Component Level:** Reusing integrated class collections and frameworks (e.g., Spring, React).
4.  **System Level:** Reusing entire COTS application systems or configurable product lines.

#### Part 2: Four Core Configuration Management (CM) Activities
1.  **Version Management:** Tracks component revisions and coordinates concurrent developer edits (Git, Subversion).
2.  **System Integration:** Automatically compiles and links specific component versions to build executable releases (GNU Make, Gradle).
3.  **Problem Tracking:** Logs bug reports and tracks developer fix progress (Bugzilla, GitHub Issues).
4.  **Release Management:** Packages and distributes official software releases to customers.

---

### Q18. Compare the 3 major Open-Source Software License models (GPL, LGPL, BSD/MIT).
**Answer:**

| License Model | Category | Reciprocal Rule | Commercial Use Impact |
| :--- | :--- | :--- | :--- |
| **GPL (GNU General Public License)** | **Reciprocal (Copyleft)** | **Yes.** If your product uses GPL code, your entire system must be open-sourced under GPL. | High Risk. Cannot sell closed-source software containing GPL code. |
| **LGPL (Lesser GPL)** | **Weak Reciprocal** | **Partial.** You can link proprietary code to LGPL libraries without open-sourcing your code. Only changes to the library itself must be published. | Medium Risk. Safe for linking standard dynamic libraries. |
| **BSD / MIT License** | **Non-Reciprocal (Permissive)** | **No.** You can embed open-source code inside proprietary closed-source software without publishing your source code. | Low Risk. Ideal for commercial closed-source software. |

---

### Q19. List and explain 5 organizational management guidelines for incorporating Open-Source Software into software projects.
**Answer:**
1.  **Component & License Tracking:** Maintain an exact log of all downloaded open-source components and their specific active license versions.
2.  **Pre-Use License Evaluation:** Audit open-source component licenses prior to adoption to ensure alignment with commercial goals.
3.  **Developer License Education:** Train developers on open-source legal risks to prevent accidental GPL contamination.
4.  **Automated License Auditing:** Utilize automated code-scanning tools to detect unauthorized open-source code snippets in production codebases.
5.  **Community Participation:** Contribute bug fixes and financial support back to open-source project communities to sustain long-term software health.


