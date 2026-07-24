# Unit 1: Overview, Software Processes, & Requirements Engineering
*(All University Exam Questions & Complete Solutions for Unit 1)*

---

## 1. Short Answer Questions (Part A)

### 1.1 Identify and list the major drawback of the Spiral Model. *(Sept 2023)*
**Answer:** The major drawback of the Spiral Model is its **high financial cost and heavy dependence on risk assessment expertise**. If risk analysis is faulty or performed by inexperienced engineers, the project can easily fail or experience major budget overruns.

---

### 1.2 Differentiate between Incremental and Iterative Development. *(Aug 2025)*
**Answer:**
*   **Incremental Development:** Building and delivering the software in functional parts/chunks (increments), where each increment adds new functional features to the working system.
*   **Iterative Development:** Refining and improving the existing codebase and features through repeated cycles (iterations) of feedback and enhancement.

---

### 1.3 List three essential processes involved in system planning and designing phase of SDLC. *(Sept 2023)*
**Answer:**
1.  **Requirements Elicitation & Analysis:** Discovering domain constraints and customer expectations.
2.  **Architectural Design:** Establishing overall system component structure and communication channels.
3.  **Interface Specification:** Defining Provides and Requires APIs and user interface layouts.

---

### 1.4 List the essential factors on which software process model selection is based. *(Sept 2023)*
**Answer:**
1.  **System Size and Complexity:** Large-scale systems favor plan-driven models; small/medium systems favor agile.
2.  **Requirements Volatility:** Unstable user requirements favor incremental/agile models; stable requirements favor waterfall.
3.  **Safety and Regulatory Constraints:** Safety-critical systems require upfront formal specification models.
4.  **Team Expertise & Customer Availability:** High customer involvement favors iterative agile approaches.

---

### 1.5 Requirement Analysis does not deal with the activity diagram. Justify. *(Sept 2023)*
**Answer:** Requirement Analysis focuses strictly on **what** services and operational constraints the customer needs (problem domain). Activity diagrams, on the other hand, model **how** internal system workflows and execution control paths operate during system design (solution domain).

---

### 1.6 When is the risk analysis in the Spiral Model performed? *(Sept 2023)*
**Answer:** Risk analysis is performed **at the beginning of every spiral iteration loop (Quadrant 2)**, immediately after identifying iteration objectives and alternative solutions.

---

### 1.7 Suggest the best way to conduct requirement validation review. *(Sept 2023)*
**Answer:** The best way is to conduct a **multidisciplinary formal review meeting** (involving customers, system architects, and test engineers) using structured review checklists to systematically verify validity, consistency, completeness, realism, and testability.

---

## 2. Long Answer Questions (Part B)

### Question 2.1: Traditional Development vs. Agile Development *(Aug 2025)*
#### Q: Differentiate between Traditional Development and Agile Development techniques.
**Answer:**

| Dimension | Traditional (Plan-Driven) Development | Agile Development |
| :--- | :--- | :--- |
| **Lifecycle Approach** | Sequential phases (Waterfall model). | Iterative sprint cycles (2–4 weeks). |
| **Requirements Management** | Complete upfront SRS sign-off before coding. | Fluid backlog prioritized continually. |
| **Customer Role** | Involved mainly during initial specs & acceptance. | Continuous daily customer collaboration. |
| **Documentation** | Heavy formal documentation deliverables. | Working code prioritized over documentation. |

---

### Question 2.2: Online Banking System Requirements *(Aug 2025)*
#### Q: Considering an Online Banking System, write any three Functional and Non-functional requirements.
**Answer:**
*   **Functional Requirements:**
    1.  *FR-1 (Fund Transfer):* System shall allow users to transfer funds between active accounts within 3 seconds.
    2.  *FR-2 (Transaction History):* System shall display searchable transaction history for the past 12 months.
    3.  *FR-3 (Bill Payment):* System shall allow setting up recurring automated bill payments.
*   **Non-Functional Requirements:**
    1.  *NFR-1 (Security):* System shall enforce Multi-Factor Authentication (MFA) and 256-bit SSL encryption.
    2.  *NFR-2 (Availability):* System uptime shall exceed 99.99% annually.
    3.  *NFR-3 (Performance):* Login page response time shall not exceed **1.0 second** under normal network loads.

---

### Question 2.3: IEEE Standard Code of Ethics (8 Principles)
#### Q: List and explain the IEEE standard code of ethics and professional practice for software engineers.
**Answer:** Public, Client & Employer, Product, Judgment, Management, Profession, Colleagues, Self.

---

### Question 2.4: Stakeholder Requirements Conflicts in Hospitality System
#### Q: Suggest stakeholders in a Hospitality Management System and explain why stakeholder requirements conflict.
**Answer:** Guest, Receptionist, Manager, Housekeeping, Finance, System Admin. Conflicts arise due to opposing goals (e.g. quick check-in vs mandatory billing address validation).

---

### Question 2.5: Formal Methods Advantages & Industry Reluctance
#### Q: Suggest advantages of developing a formal specification and using it in a formal development process. Why has industry been reluctant to adopt formal methods?
**Answer:** Advantages: Unambiguous math logic, formal proof of correctness. Reluctance: High math skill barrier, heavy time investment.


<div class="page-break"></div>

# Unit 2: System Modeling, Architectural Design, & Object-Oriented Design
*(All University Exam Questions & Complete Solutions for Unit 2)*

---

## 1. Short Answer Questions (Part A)

### 1.1 List and identify the worst type of coupling technique and state the reason. *(Sept 2023)*
**Answer:** The worst type of coupling is **Content Coupling (Pathological Coupling)**.
*Reason:* Content coupling occurs when one software module directly accesses, modifies, or depends on the internal private data or internal control flow of another module. This completely violates encapsulation and information hiding principles, making code changes extremely bug-prone.

---

### 1.2 List two purposes of Use Case Diagrams. *(Aug 2025)*
**Answer:**
1.  **Define System Boundaries & Scope:** Illustrates interactions between external actors (users/systems) and internal system services.
2.  **Stakeholder Communication:** Provides a clear, non-technical visual summary of user requirements.

---

### 1.3 What are the benefits of designing and documenting software architecture?
**Answer:** Stakeholder communication, System analysis of NFRs, Large-scale pattern reuse.

---

### 1.4 The Gang of Four defined four essential elements of design patterns. Which are they?
**Answer:** Pattern Name, Problem Description, Solution Description, Consequences.

---

## 2. Long Answer Questions (Part B)

### Question 2.1: Façade Pattern and Iterator Pattern (GoF Design Patterns) *(Aug 2025)*
#### Q: Elaborate the Façade Pattern and Iterator Pattern with examples.
**Answer:**
*   **Façade Pattern (Structural Pattern):**
    *   *Concept:* Provides a unified, simplified high-level interface to a set of interfaces in a complex subsystem, shielding client code from complex internal subsystem interactions.
    *   *Example:* A `HomeTheaterFacade` providing a single `watchMovie()` method that internally orchestrates `Amplifier.on()`, `DvdPlayer.play()`, and `Projector.down()`.
*   **Iterator Pattern (Behavioral Pattern):**
    *   *Concept:* Provides a way to access elements of an aggregate object (like a list or tree) sequentially without exposing its underlying internal data representation.
    *   *Example:* Java `Iterator` interface (`hasNext()`, `next()`) traversing an internal LinkedList or Array list without exposing pointer structures.

---

### Question 2.2: State Machine Diagram for Microwave & Activity Diagram for Order Processing *(Aug 2025)*
#### Q: Construct a State Machine Diagram for a Microwave Operation and an Activity Diagram for an Order Processing System.
**Answer:**

#### Microwave Operation State Machine Diagram:

```mermaid
stateDiagram-v2
    [*] --> Idle: Door Closed & Power On
    Idle --> DoorOpen: User opens door
    DoorOpen --> Idle: User closes door
    Idle --> SettingTime: User presses timer buttons
    SettingTime --> Cooking: User presses "Start"
    Cooking --> CookingPaused: User opens door mid-cycle
    CookingPaused --> Cooking: User closes door & presses "Start"
    Cooking --> Idle: Timer reaches 0:00 (Beep)
    Idle --> [*]
```

---

### Question 2.3: Use Case Diagram for Library Management System *(Aug 2025)*
#### Q: Draw a Use Case Diagram for a Library Management System covering issue, search, and update operations.
**Answer:**

```mermaid
graph LR
    Member["Library Member (Actor)"] --- Search["Use Case: Search Books"]
    Member --- Issue["Use Case: Issue / Borrow Book"]
    
    Librarian["Librarian (Actor)"] --- Update["Use Case: Update Book Catalog"]
    Librarian --- Issue

    style Search fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style Issue fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style Update fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

---

### Question 2.4: System Analysis vs. System Design *(Sept 2023)*
#### Q: Compare System Analysis and System Design.
**Answer:**

| Dimension | System Analysis | System Design |
| :--- | :--- | :--- |
| **Primary Focus** | Problem Domain (*"What should the system do?"*). | Solution Domain (*"How will the system be built?"*). |
| **Key Output** | Software Requirements Specification (SRS) & Use Cases. | System Architecture, Class Diagrams, Database Schemas. |
| **Stakeholder Orientation** | Customer and business end-user oriented. | Software developer and architect oriented. |

---

### Question 2.5: Advantages and Disadvantages of OOAD *(Sept 2023)*
#### Q: Discuss the advantages and disadvantages of OOAD in Software Engineering.
**Answer:**
*   **Advantages:**
    1.  *High Modularity & Encapsulation:* Internal object state is protected, reducing global coupling.
    2.  *Improved Code Reuse:* Inheritance and polymorphism allow extending existing class structures effortlessly.
    3.  *Domain Alignment:* Object classes map directly to real-world business entities.
*   **Disadvantages:**
    1.  *Execution Performance Overhead:* Polymorphism and dynamic binding introduce minor runtime overhead.
    2.  *Complexity for Simple Systems:* Simple procedural scripts become over-engineered when structured as complex class hierarchies.


<div class="page-break"></div>

# Unit 3: Software Testing, Software Evolution, & Component-Based SE
*(All University Exam Questions & Complete Solutions for Unit 3)*

---

## 1. Short Answer Questions (Part A)

### 1.1 White-box testing can also be classified as structural testing. Justify with reasons. *(Sept 2023)*
**Answer:** White-box testing is called **structural testing** because the test engineer has full visibility into the internal source code structure. Test cases are derived directly from the control flow graph, loops, internal logic paths, statements, and decision conditions of the software.

---

### 1.2 Give two examples of Legacy System Replacement. *(Aug 2025)*
**Answer:**
1.  **Replacing a 30-year-old COBOL Mainframe Core Banking System** with a modern distributed cloud microservices architecture.
2.  **Replacing an obsolete client-server legacy ERP system** with a web-based SAP S/4HANA enterprise cloud application.

---

### 1.3 Finding and fixing program defects is called ________.
**Answer:** **Debugging**.

---

### 1.4 Write the primary goal of the release testing process.
**Answer:** To convince the supplier and customer that the system is dependable, satisfies specified requirements, and is suitable for operational release.

---

### 1.5 Define Refactoring.
**Answer:** Modifying code structure to improve maintainability without altering external behavior.

---

## 2. Long Answer Questions (Part B)

### Question 2.1: Basis Path Testing Steps & Cyclomatic Complexity Calculation

#### Q: Mention the steps of Path Testing. Calculate the Cyclomatic Complexity for the given control flow graph.

```pascal
WHILE NOT EOF LOOP
    Read Record;
    IF field1 equals 0 THEN
        Add field1 to Total
        Increment Counter
    ELSE
        IF field2 equals 0 THEN
            Print Total, Counter
            Reset Counter
        ELSE
            Subtract field2 from Total
        END IF
    END IF
    Print "End Record"
END LOOP
Print Counter
```

**Adjacency List:**
*   `1 = [2, 9]` *(Node 1: WHILE condition. True -> 2, False -> 9)*
*   `2 = [4, 3]` *(Node 2: IF field1 == 0. True -> 3, False -> 4)*
*   `3 = [8]` *(Node 3: Add/Increment block -> 8)*
*   `4 = [5, 6]` *(Node 4: IF field2 == 0. True -> 5, False -> 6)*
*   `5 = [7]` *(Node 5: Print/Reset block -> 7)*
*   `6 = [7]` *(Node 6: Subtract block -> 7)*
*   `7 = [8]` *(Node 7: End IF 2 join block -> 8)*
*   `8 = [1]` *(Node 8: Print "End Record" -> Loop back to 1)*
*   `9 = []` *(Node 9: Exit loop -> Print Counter -> Stop)*

---

### Step-by-Step Answer:

#### PART 1: Four Steps of Basis Path Testing
1.  **Draw Program Control Flow Graph (CFG):** Convert source code statements and conditional decisions into nodes and directed edges.
2.  **Compute Cyclomatic Complexity ($V(G)$):** Determine the number of linearly independent paths using graph parameters ($E, N, P$) or predicate node counts.
3.  **Identify Independent Path Set:** List the $V(G)$ independent paths, ensuring each path traverses at least one new edge not covered by previous paths.
4.  **Derive Test Cases:** Prepare explicit input data parameters and expected output assertions to force execution along every independent path.

---

#### PART 2: Control Flow Graph (CFG) Visualization

```mermaid
graph TD
    1["Node 1: WHILE NOT EOF"] -->|True| 2["Node 2: IF field1 == 0"]
    1 -->|False| 9["Node 9: Print Counter & Stop"]
    2 -->|True| 3["Node 3: Add field1 & Increment"]
    2 -->|False| 4["Node 4: IF field2 == 0"]
    3 --> 8["Node 8: Print End Record"]
    4 -->|True| 5["Node 5: Print & Reset Counter"]
    4 -->|False| 6["Node 6: Subtract field2"]
    5 --> 7["Node 7: End IF"]
    6 --> 7
    7 --> 8
    8 -->|Loop Back| 1

    style 1 fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style 2 fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style 4 fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

---

#### PART 3: Cyclomatic Complexity Computation ($V(G)$)

*   **Graph Parameters:**
    *   Number of Nodes ($N$) = **9** *(Nodes 1 through 9)*
    *   Number of Edges ($E$) = **11** *(1->2, 1->9, 2->4, 2->3, 3->8, 4->5, 4->6, 5->7, 6->7, 7->8, 8->1)*
    *   Connected Components ($P$) = **1**

#### Formula 1 (Edge-Node Method):
$$V(G) = E - N + 2P = 11 - 9 + 2(1) = \mathbf{4}$$

#### Formula 2 (Predicate Node Method):
Predicate nodes are nodes with out-degree $> 1$ (decision nodes: **Node 1**, **Node 2**, **Node 4**).
$$V(G) = \text{Predicate Nodes} + 1 = 3 + 1 = \mathbf{4}$$

#### Formula 3 (Enclosed Regions Method):
$$V(G) = \text{Bounded Regions} + 1 = 3 + 1 = \mathbf{4}$$

$$\mathbf{Cyclomatic\ Complexity\ V(G) = 4}$$

---

#### PART 4: Four Linearly Independent Execution Paths

1.  **Path 1 (Immediate EOF / Empty File):**
    $$1 \rightarrow 9$$
2.  **Path 2 (field1 equals 0):**
    $$1 \rightarrow 2 \rightarrow 3 \rightarrow 8 \rightarrow 1 \rightarrow 9$$
3.  **Path 3 (field1 != 0 AND field2 equals 0):**
    $$1 \rightarrow 2 \rightarrow 4 \rightarrow 5 \rightarrow 7 \rightarrow 8 \rightarrow 1 \rightarrow 9$$
4.  **Path 4 (field1 != 0 AND field2 != 0):**
    $$1 \rightarrow 2 \rightarrow 4 \rightarrow 6 \rightarrow 7 \rightarrow 8 \rightarrow 1 \rightarrow 9$$

---

### Question 2.2: Four Types of Interface Errors
#### Q: Elaborate the types of Interface Errors with suitable examples.
**Answer:** Parameter Mismatch, Parameter Misinterpretation, Timing Errors (race conditions), Shared Memory Corruption.

---

### Question 2.3: Manual Testing vs. Automated Testing Procedures
#### Q: Illustrate Manual Testing and Automated Testing procedures with examples.
**Answer:** Manual QA click scripts vs. JUnit `assertEquals()` test suites.


<div class="page-break"></div>

# Unit 4: Project Management & Project Planning
*(All University Exam Questions & Complete Solutions for Unit 4)*

---

## 1. Short Answer Questions (Part A)

### 1.1 Mention two advantages of Group Cohesiveness. *(Aug 2025)*
**Answer:**
1.  **Improved Communication & Knowledge Sharing:** Members communicate informally and share technical knowledge openly without friction.
2.  **Higher Team Retention & Morale:** Strong mutual trust reduces staff turnover and increases individual commitment to team goals.

---

### 1.2 Identify the type of risk for the given project scenarios. *(Aug 2025)*
**Answer:**
*   *Scenario A (Key developer leaves company during sprint):* **Project Risk** (affects project schedule and staffing).
*   *Scenario B (Database component fails to handle 10,000 TPS):* **Technical Risk** (affects software performance and architecture).
*   *Scenario C (Competitor launches free software offering same features):* **Business Risk** (affects product commercial viability).

---

### 1.3 Staff turnover is an example of ________ risk.
**Answer:** **Project** (or **People / Management**) risk.

---

### 1.4 Calculate Expected Monetary Value (EMV).
**Answer:** $\text{EMV} = (0.60 \times \$100,000) + (0.40 \times -\$100,000) = \mathbf{+\$20,000}$.

---

## 2. Long Answer Questions (Part B)

### Question 2.1: Product Risk, Project Risk, and Business Risk *(Aug 2025)*
#### Q: Elaborate Product Risk, Project Risk and Business Risk with examples.
**Answer:**
1.  **Product Risk:** Risks affecting the quality, performance, or dependability of the software artifact being developed.
    *   *Example:* Software component fails memory benchmark tests or contains un-patched security vulnerabilities.
2.  **Project Risk:** Risks affecting project schedule, staffing, or financial budget limits.
3.  **Business Risk:** Risks affecting the commercial viability or organization delivering the product (e.g., market demand collapses).

---

### Question 2.2: Factors Affecting Group Communication *(Aug 2025)*
#### Q: Discuss the factors that affect Group Communication.
**Answer:**
1.  **Group Size:** As team size ($N$) grows, communication channels increase quadratically ($N(N-1)/2$), increasing noise and delay.
2.  **Team Structure:** Hierarchical teams restrict communication to formal reports; flat self-organizing teams communicate informally.
3.  **Physical Workspace Layout:** Open-plan collaborative spaces encourage frequent spontaneous discussions compared to isolated cubicles.
4.  **Team Diversity & Culture:** Diverse skill sets and cultural backgrounds require clear inclusion policies to prevent communication friction.

---

### Question 2.3: Project Management Stages with Examples *(Sept 2023)*
#### Q: Illustrate Project Management stages with examples.
**Answer:**
1.  **Proposal Writing:** Submitting contract bids and feasibility studies to win client funding.
2.  **Project Planning & Scheduling:** Creating WBS and Gantt charts allocating developer tasks.
3.  **Project Execution & Monitoring:** Conducting daily stand-ups and tracking burn-down charts to manage schedule slippage.
4.  **Risk Management:** Assessing project risks and executing mitigation strategies.
5.  **Project Closure & Post-Mortem:** Conducting retrospective reviews and archiving project artifacts.

---

### Question 2.4: Popular Project Size Estimation Techniques *(Sept 2023)*
#### Q: List and identify popular project size estimation techniques used in Software Engineering and briefly discuss them.
**Answer:**
1.  **Source Lines of Code (SLOC / KLOC):** Counting thousands of lines of source code.
2.  **Function Point (FP) Analysis:** Quantifying user-facing inputs, outputs, queries, files, and external interfaces.
3.  **Object Points:** Counting number of UI screens, database tables, and reports (used in COCOMO-II prototyping phase).
4.  **Use Case Points (UCP):** Estimating system size based on number of Use Cases and Actor complexity.
5.  **COCOMO-II Algorithmic Modeling:** Mathematical estimation based on KSLOC converted from FPs multiplied by cost drivers.


<div class="page-break"></div>

# Unit 5: Agile Software Development, Kanban, & Agile Coaching
*(All University Exam Questions & Complete Solutions for Unit 5)*

---

## 1. Short Answer Questions (Part A)

### 1.1 List the principles of Kanban. *(Aug 2025)*
**Answer:**
1.  **Visualize Workflow:** Use visual boards with cards representing work items.
2.  **Limit Work in Progress (WIP):** Set explicit bounds on active tasks in each workflow state.
3.  **Manage Flow:** Track and optimize the movement of items across states.
4.  **Make Process Policies Explicit:** Define clear criteria for moving tasks between states.
5.  **Implement Feedback Loops:** Conduct regular stand-ups and continuous reviews.
6.  **Improve Collaboratively:** Continuously evolve processes using empirical measurement.

---

### 1.2 List any four Agile development methods. *(Aug 2025)*
**Answer:**
1.  **Scrum**, 2. **Extreme Programming (XP)**, 3. **Kanban**, 4. **Feature-Driven Development (FDD)**.

---

### 1.3 What is Extreme Programming (XP)?
**Answer:** An agile methodology that pushes recognized practices (testing, code review, refactoring) to extreme levels via continuous iterations and developer collaboration.

---

### 1.4 What does it mean to be an agile team?
**Answer:** A self-organizing, cross-functional group that delivers working software in short iterations and embraces requirement changes.

---

## 2. Long Answer Questions (Part B)

### Question 2.1: Extreme Programming (XP) Release Cycle Diagram *(Aug 2025)*
#### Q: Summarize the Extreme Programming Release Cycle with a neat diagram.
**Answer:**

```mermaid
graph TD
    UserStories["1. Select User Stories for Release"] --> BreakDown["2. Break Down Stories into Tasks"]
    BreakDown --> PlanRelease["3. Plan Release & Assign Tasks"]
    PlanRelease --> DevLoop["4. Development Loop\n(Test-First -> Pair Code -> Refactor)"]
    DevLoop --> IntegTest["5. Continuous Integration & System Test"]
    IntegTest --> DeployRelease["6. Deploy Working Software Release"]

    style UserStories fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style DevLoop fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style DeployRelease fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

*   **Story Selection:** User stories are evaluated and chosen for the release.
*   **Task Breakdown:** Stories are broken down into specific developer tasks.
*   **Development Loop:** Programmers execute **Test-First Development**, **Pair Programming**, and **Refactoring** continuously.
*   **Release Deployment:** Software passes continuous integration tests and is deployed to operational users.

---

### Question 2.2: Terminologies of a Sprint Cycle with Diagram *(Aug 2025)*
#### Q: Discuss the terminologies of a Sprint Cycle with a neat diagram.
**Answer:**

```mermaid
graph LR
    ProdBacklog["Product Backlog\n(Master Feature List)"] --> SprintPlan["Sprint Planning\n(Select Sprint Goal)"]
    SprintPlan --> SprintBacklog["Sprint Backlog\n(Sprint Tasks)"]
    SprintBacklog --> SprintExec["Sprint Execution (2-4 Weeks)\n(Daily Standup Meetings)"]
    SprintExec --> SprintReview["Sprint Review & Retrospective"]
    SprintReview --> Increment["Potentially Shippable Increment"]

    style ProdBacklog fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style SprintExec fill:#e0f7fa,stroke:#00838f,stroke-width:2px
```

1.  **Product Backlog:** Prioritized list of all features, user stories, and bug fixes managed by Product Owner.
2.  **Sprint Planning:** Meeting where team selects backlog items for upcoming sprint.
3.  **Sprint Backlog:** Detailed set of tasks committed by the team for the current sprint duration.
4.  **Daily Stand-up:** 15-minute daily sync reviewing completed work, planned tasks, and blockers.
5.  **Sprint Review & Retrospective:** Reviewing delivered features with stakeholders and evaluating team process improvements.

---

### Question 2.3: Role of Kanban in Improving, Measuring, and Managing Workflow *(Aug 2025)*
#### Q: Summarize the role of Kanban in improving, measuring and managing workflow.
**Answer:**
*   **Improving Workflow:** Eliminates bottlenecks by setting explicit **Work-in-Progress (WIP)** limits on each column, preventing team overload.
*   **Measuring Workflow:** Tracks quantitative metrics such as **Lead Time** (time from request to delivery) and **Cycle Time** (time from work start to completion) using cumulative flow diagrams.
*   **Managing Workflow:** Makes workflow states completely transparent on physical/digital Kanban boards, allowing continuous process optimization.
