# Introduction to Software Project Management
*(Based on Ian Sommerville, "Software Engineering" - Chapter 22)*

## 1. Overview: The Importance of Project Management
Software project management is an essential discipline within professional software engineering. Because software development is constrained by organizational budgets and schedule limits, project managers are needed to steer projects to success. 

While good management cannot guarantee project success, **bad management almost always results in project failure**—leading to late deliveries, cost overruns, and software that fails to meet customer expectations.

### 1.1 Success Criteria for Software Projects
For most software projects, the primary success criteria are:
*   **On-Time Delivery:** Delivering the software to the customer at the agreed time.
*   **On-Budget Execution:** Keeping the overall costs within the allocated budget.
*   **Meeting Expectations:** Delivering software that conforms to the customer’s requirements and quality expectations.
*   **Coherent Development Team:** Fostering and maintaining a well-functioning, highly motivated, and collaborative development team.

---

## 2. Why Software Management is Uniquely Challenging
Software engineering differs fundamentally from other engineering disciplines (such as civil or mechanical engineering). These unique characteristics introduce specific challenges for project managers:

```mermaid
graph TD
    A["Unique Software Challenges"] --> B["1. Intangibility"]
    A --> C["2. One-Off Projects"]
    A --> D["3. Process Variability"]

    style A fill:#e1f5fe,stroke:#0288d1,stroke-width:2px
```

1.  **The Product is Intangible:** 
    *   *Contrast:* In a construction project (e.g., building a bridge), progress is visually obvious. If a schedule slips, unfinished structures are visible.
    *   *Software Reality:* Software cannot be seen or touched. Managers cannot check progress simply by looking at the artifact. They must rely on reports, metrics, and secondary artifacts (like completed code commits, design documents, and test logs) to verify progress.
2.  **Projects are Often "One-Off" (Unique):**
    *   *Contrast:* Many physical engineering projects repeat established processes with minor variations.
    *   *Software Reality:* Every large software project is unique due to varying requirements, differing organizational environments, and rapid changes in technology/platforms. Experience gained on a past project might become obsolete or non-transferable to a new project due to different technologies.
3.  **Processes are Variable and Organization-Specific:**
    *   *Contrast:* Engineering processes for physical structures are standardized and well-understood.
    *   *Software Reality:* Different organizations use vastly different development processes (ranging from highly structured plan-driven systems to lightweight Agile methods). It is difficult to reliably predict when process variations will lead to development bottlenecks.

---

## 3. Factors Affecting Project Management Style
A project manager cannot follow a single, standardized job description. Management styles vary depending on six crucial situational factors:

| Factor | Description & Management Implications |
| :--- | :--- |
| **1. Company Size** | Small companies operate with informal communication and low overhead. Large companies require formal reporting hierarchies, strict budgeting, and approval processes. |
| **2. Software Customers** | Internal customers allow informal communication. External customers require formal communication channels. Government clients demand bureaucratic, policy-compliant procedures. |
| **3. Software Size** | Small teams can collaborate informally in one room. Large systems require multiple distributed teams, needing structured communication and coordination. |
| **4. Software Type** | Consumer products need less formal documentation of decisions. Safety-critical systems require exhaustive records and justifications for all decisions to verify safety audits. |
| **5. Organizational Culture** | Affects risk tolerance (risk-seeking vs. risk-averse) and team dynamics (individual-focused vs. group-focused). |
| **6. Development Processes** | Agile processes favor lightweight, informal management. Formal plan-driven processes require constant monitoring to ensure compliance. |

---

## 4. Fundamental Project Management Activities
Regardless of the organization, five core activities are common to all software project managers:

```mermaid
graph LR
    Plan["1. Project Planning"] --> Risk["2. Risk Management"]
    Risk --> People["3. People Management"]
    People --> Report["4. Reporting"]
    Report --> Proposal["5. Proposal Writing"]
    
    style Plan fill:#ffebee,stroke:#c62828,stroke-width:2px
    style Risk fill:#fff8e1,stroke:#f57f17,stroke-width:2px
    style People fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
    style Report fill:#e1f5fe,stroke:#0288d1,stroke-width:2px
    style Proposal fill:#f3e5f5,stroke:#8e24aa,stroke-width:2px
```

1.  **Project Planning:** Planning, estimating, and scheduling project milestones. Assigning tasks to appropriate team members, monitoring progress, and ensuring work aligns with budget and quality standards.
2.  **Risk Management:** Identifying risks that might delay or compromise the project, monitoring those risks, and establishing mitigation plans to resolve issues when they occur.
3.  **People Management:** Selecting team members, resolving conflicts, and building team cohesion to ensure high productivity and morale.
4.  **Reporting:** Writing concise, technical and executive progress summaries for company management and external customers during periodic reviews.
5.  **Proposal Writing:** Winning contracts by writing proposals that describe the project's objectives, how it will be executed, and providing justified cost and schedule estimates.


<div class="page-break"></div>

# COCOMO Cost Modeling: Part 1
*(Based on Ian Sommerville, "Software Engineering" - Chapter 23)*

## 1. Overview of COCOMO II
The **COCOMO II (COnstructive COst MOdel II)** is the most widely known empirical, algorithmic software cost estimation model. Derived by Barry Boehm and his collaborators, it was built by collecting and analyzing historical data from a large number of completed software projects.

### 1.1 Evolution from COCOMO 81
*   **Original COCOMO (COCOMO 81):** Focused primarily on custom code development from scratch (Organic, Semi-detached, and Embedded modes).
*   **COCOMO II:** Updated to match modern software engineering practices, such as rapid software development (using dynamic languages), database programming, and component reuse.

---

## 2. The Four COCOMO II Submodels
To produce increasingly detailed estimates as the project moves through its lifecycle, COCOMO II provides four distinct submodels:

![COCOMO Estimation Models](Images/23.10.png)

1.  **Application Composition Model:** Used for prototyping and projects built via database programming, scripting, or composing existing components. Size is measured in **Application Points**.
2.  **Early Design Model:** Used during the early design stage after requirements are agreed. Size is estimated in **Function Points**, converted to **KSLOC**, and adjusted by 7 multipliers.
3.  **Reuse Model:** Used to calculate the effort required to integrate reusable white-box components or automatically generated code.
4.  **Post-Architecture Model:** The most detailed model, used once the system architecture is designed. Size is estimated in KSLOC and adjusted by **17 cost drivers** and **5 scale factors**.

---

## 3. The Application Composition Model
This model is designed for rapid prototyping or systems built from database/reusable scripting components.

### 3.1 Sizing via New Application Points (NAP)
Size is calculated in **Application Points** (or Object Points) based on four metrics:
1.  The number of separate screens or web pages.
2.  The number of reports produced.
3.  The number of imperatively programmed modules (e.g., Java files).
4.  The number of lines of scripting or database code.

These application points are adjusted for complexity and developer/tool productivity (**PROD**):

| Developer Experience & Tool Capability | Very Low | Low | Nominal | High | Very High |
| :--- | :---: | :---: | :---: | :---: | :---: |
| **PROD (NAP / Month)** | 4 | 7 | 13 | 25 | 50 |

### 3.2 Effort Formula
$$\text{Effort (PM)} = \frac{\text{NAP} \times \left(1 - \frac{\%\text{reuse}}{100}\right)}{\text{PROD}}$$

Where:
*   **PM:** Effort in Person-Months.
*   **NAP:** Number of Application Points.
*   **%reuse:** The percentage of code drawn from pre-existing reusable components.
*   **PROD:** Productivity rate from the table above.

---

### 3.3 Solved Numerical Example: Application Composition
**Problem:** A team is developing a prototype system estimated to contain **80 Application Points**. The project is expected to utilize **30% pre-existing reusable components**. The development team has **Nominal** experience and tool capability. 
Calculate the estimated development effort.

*   **Given:**
    *   $\text{NAP} = 80$
    *   $\%\text{reuse} = 30$
    *   $\text{PROD} = 13$ (from the Nominal rating)

*   **Calculation:**
$$\text{PM} = \frac{80 \times \left(1 - \frac{30}{100}\right)}{13}$$
$$\text{PM} = \frac{80 \times 0.7}{13} = \frac{56}{13} \approx \mathbf{4.31 \text{ Person-Months}}$$

---

## 4. The Early Design Model
Used before architectural design details are finalized, when user requirements are agreed and initial options are being compared.

### 4.1 Effort Formula
$$\text{Effort (PM)} = 2.94 \times \text{Size}^B \times M$$

Where:
*   **Size:** Expressed in **KSLOC** (Thousands of Lines of Source Code), estimated by converting Function Points to code size based on the target programming language.
*   **B (Complexity Exponent):** Varies from **1.1 to 1.24** depending on organizational scale factors (novelty, flexibility, maturity, etc.).
*   **M (Multiplier):** Calculated by multiplying **7 early design multipliers**:
$$M = \text{PERS} \times \text{PREX} \times \text{RCPX} \times \text{RUSE} \times \text{PDIF} \times \text{SCED} \times \text{FSIL}$$

*   **Cost Multipliers (1 to 6 scale: Very Low to Very High):**
    *   `PERS`: Personnel capability.
    *   `PREX`: Personnel experience.
    *   `RCPX`: Product reliability and complexity.
    *   `RUSE`: Reuse required.
    *   `PDIF`: Platform difficulty.
    *   `SCED`: Schedule constraints.
    *   `FSIL`: Support facilities.

---

### 4.2 Solved Numerical Example: Early Design Model
**Problem:** A system is estimated to be **40 KSLOC**. The complexity exponent $B$ is calculated to be **1.15**. The multiplier product $M$ is computed as **0.90** (due to highly capable personnel). 
Calculate the estimated development effort.

*   **Given:**
    *   $\text{Size} = 40 \text{ KSLOC}$
    *   $B = 1.15$
    *   $M = 0.90$

*   **Calculation:**
$$\text{PM} = 2.94 \times (40)^{1.15} \times 0.90$$
*   First calculate $40^{1.15}$:
$$40^{1.15} \approx 69.64$$
*   Multiply factors:
$$\text{PM} = 2.94 \times 69.64 \times 0.90 \approx \mathbf{184.27 \text{ Person-Months}}$$


<div class="page-break"></div>

# COCOMO Cost Modeling: Part 2
*(Based on Ian Sommerville, "Software Engineering" - Chapter 23)*

## 1. The COCOMO II Reuse Model
The reuse model calculates the effort needed to integrate pre-existing white-box reusable code components or automatically generated code.

### 1.1 Black-Box vs. White-Box Reuse
*   **Black-Box Reuse:** Code is integrated without making changes (e.g., standard libraries). Development effort is assumed to be **zero**, and its size is ignored in effort calculations.
*   **White-Box Reuse:** Reused code must be adapted, understood, and modified to integrate with new code.

### 1.2 Equivalent Source Lines of Code (ESLOC)
To calculate effort for white-box reuse, the code size is converted to **ESLOC (Equivalent Source Lines of Code)** using the following formula:

$$\text{ESLOC} = \text{ASLOC} \times \left(1 - \frac{\text{AT}}{100}\right) \times \text{AAM}$$

Where:
*   **ASLOC:** The number of lines of code in the reused components that need changes.
*   **AT:** The percentage of reused code that can be modified automatically (reducing manual adaptation effort).
*   **AAM (Adaptation Adjustment Multiplier):** Adjusts the estimate based on three factors:
$$\text{AAM} = \text{AA} + \text{SU} + \text{AAF}$$
    *   **AA (Assessment Factor):** The effort spent searching for and evaluating the component for reuse (ranges from **0 to 8**).
    *   **SU (Software Understanding):** The effort required to understand the code (ranges from **10** for clean, object-oriented code to **50** for complex, unstructured code).
    *   **AAF (Adaptation Adjustment Factor):** The effort required to make design, code, and integration changes.

Once ESLOC is calculated, it is plugged into the effort formula as the **Size** parameter:
$$\text{Effort} = A \times \text{ESLOC}^B \times M$$

---

### 1.3 Solved Numerical Example: ESLOC & Reuse Effort
**Problem:** A project is reusing **20,000 lines of code (ASLOC)** from an older system. **20% of the modifications can be done automatically (AT)**. 
The Adaptation Adjustment Multiplier (AAM) factors are: $\text{AA} = 4$, $\text{SU} = 20$, and $\text{AAF} = 16$. 
Calculate the **ESLOC** and the estimated effort if $A = 2.94$, $B = 1.10$, and $M = 1.0$.

*   **Given:**
    *   $\text{ASLOC} = 20,000$ (or 20 KSLOC)
    *   $\text{AT} = 20$
    *   $\text{AAM} = \frac{\text{AA} + \text{SU} + \text{AAF}}{100} = \frac{4 + 20 + 16}{100} = \frac{40}{100} = 0.40$

*   **Calculation for ESLOC:**
$$\text{ESLOC} = 20,000 \times \left(1 - \frac{20}{100}\right) \times 0.40$$
$$\text{ESLOC} = 20,000 \times 0.80 \times 0.40 = 16,000 \times 0.40 = \mathbf{6,400 \text{ LOC}} \quad (6.4 \text{ KSLOC})$$

*   **Calculation for Effort:**
$$\text{Effort} = 2.94 \times (6.4)^{1.10} \times 1.0$$
*   First calculate $6.4^{1.10}$:
$$6.4^{1.10} \approx 7.64$$
*   Multiply factors:
$$\text{Effort} = 2.94 \times 7.64 \times 1.0 \approx \mathbf{22.46 \text{ Person-Months}}$$

---

## 2. The Post-Architecture Level
This model is the most detailed COCOMO II submodel. It is applied after the initial software architecture has been designed.

### 2.1 Total Size Calculation
$$\text{Total Size} = \text{SLOC (New Code)} + \text{ESLOC (Reused Code)} + \text{Modified Code (Requirements Volatility)}$$

### 2.2 Exponent B Calculation (Scale Factors)
Unlike the early design model where $B$ is a generic range, the Post-Architecture model calculates $B$ using **5 scale factors** rated on a **0 (Extra-High / Excellent)** to **5 (Very Low / Poor)** scale:

1.  **Precedentedness (PREC):** Experience of the organization in this specific domain.
2.  **Development Flexibility (FLEX):** Degree of flexibility allowed by the client.
3.  **Architecture/Risk Resolution (RESL):** Depth of risk analysis carried out.
4.  **Team Cohesion (TEAM):** How well the team works together.
5.  **Process Maturity (PMAT):** The organization's CMM process maturity rating.

$$\text{Exponent B} = 1.01 + \frac{\sum(\text{Scale Factor Ratings})}{100}$$

---

### 2.3 Solved Numerical Example: Exponent B
**Problem:** An organization has the following scale factor ratings for a new project:
*   Precedentedness (PREC): Low (rating = 4)
*   Development Flexibility (FLEX): Very High (rating = 1)
*   Architecture/Risk Resolution (RESL): Very Low (rating = 5)
*   Team Cohesion (TEAM): Nominal (rating = 3)
*   Process Maturity (PMAT): Nominal (rating = 3)
Calculate the Exponent $B$.

*   **Calculation:**
$$\sum(\text{Ratings}) = 4 + 1 + 5 + 3 + 3 = 16$$
$$\text{Exponent B} = 1.01 + \frac{16}{100} = 1.01 + 0.16 = \mathbf{1.17}$$

---

## 3. Project Duration and Staffing

### 3.1 Time to Develop (TDEV) Formula
COCOMO II estimates the nominal calendar time (in months) required to complete a project using this equation:

$$\text{TDEV} = 3 \times (\text{PM})^{(0.33 + 0.2 \times (B - 1.01))}$$

Where:
*   **PM:** Effort calculated from the COCOMO model (Person-Months).
*   **B:** The complexity exponent calculated above.

---

### 3.2 Solved Numerical Example: TDEV Calculation
**Problem:** A project is estimated to require **80 Person-Months (PM)** of effort. The complexity exponent $B$ has been calculated as **1.16**. 
Calculate the estimated nominal project duration in months.

*   **Given:**
    *   $\text{PM} = 80$
    *   $B = 1.16$

*   **Calculation:**
*   First calculate the exponent term:
$$\text{Exponent} = 0.33 + 0.2 \times (1.16 - 1.01) = 0.33 + 0.2 \times (0.15) = 0.33 + 0.03 = 0.36$$
*   Now apply the formula:
$$\text{TDEV} = 3 \times (80)^{0.36}$$
*   Calculate $80^{0.36}$:
$$80^{0.36} \approx 4.84$$
*   Multiply:
$$\text{TDEV} = 3 \times 4.84 \approx \mathbf{14.52 \text{ Months}}$$

---

### 3.3 Schedule Compression & Brooks' Law
*   **Schedule Compression (Accelerating Delivery):** 
    *   If a customer demands the software earlier than the nominal $TDEV$, the team must compress the schedule.
    *   Compression increases the overall effort required. COCOMO accounts for this via the **SCED (Schedule) multiplier**.
    *   *Example:* Compressing a 13-month nominal schedule down to 10 months (~25% compression) requires a SCED multiplier of **1.43**, adding almost **50% extra effort** to the project.
*   **Brooks' Law & Staff Allocation Limits:**
    *   You **cannot** calculate the number of people needed by dividing Effort by Schedule: $\text{Staff} \neq \text{PM} / \text{TDEV}$.
    *   Adding people to a project reduces individual developer productivity due to increased communication and integration overhead (known as **Brooks' Law**: *"Adding human power to a late software project makes it later"*).
    *   *Example:* If 4 people can finish a project in 13 months (52 PM), completing the same work in 11 months will actually require 6 people (66 PM), not just 5.
*   **Staffing Curve:** Teams should start small (initial design), peak during coding/testing, and scale down during deployment. Rapid early staffing spikes correlate with project delays.


<div class="page-break"></div>

# Risk Management in Software Projects
*(Based on Ian Sommerville, "Software Engineering" - Chapter 22)*

## 1. Introduction to Risk Management
Risk management is one of the most critical responsibilities of a software project manager. A **risk** is defined as an undesirable event that has some probability of occurring and, if it does occur, will negatively impact the project schedule, cost, software quality, or the organization.

Risk management involves **anticipating** potential risks, understanding their potential impact, and taking proactive actions to either avoid them or minimize their disruption.

---

## 2. Classification of Risks

### 2.1 Classification by What They Affect
Sommerville classifies software risks into three primary categories based on their direct impact:

```mermaid
graph TD
    R["Software Risks"] --> Project["1. Project Risks (Schedule & Resources)"]
    R --> Product["2. Product Risks (Quality & Performance)"]
    R --> Business["3. Business Risks (Organizational Impact)"]

    style R fill:#ffebee,stroke:#c62828,stroke-width:2px
```

1.  **Project Risks:**
    *   *Definition:* Threaten the project schedule or resources.
    *   *Example:* An experienced system architect leaves the team. Recruiting and training a replacement takes time, delaying the software design phase.
2.  **Product Risks:**
    *   *Definition:* Threaten the quality, reliability, or performance of the software being developed.
    *   *Example:* A third-party database component fails to process transactions at the expected speed, slowing down the overall system performance.
3.  **Business Risks:**
    *   *Definition:* Threaten the organization developing or procuring the software.
    *   *Example:* A competitor releases a similar, cheaper software product before our project is completed, making our product economically unviable.

> [!NOTE]
> **Risk Overlap:** Risk categories often overlap. For instance, the loss of a key developer is a **Project Risk** (schedule delay), a **Product Risk** (the replacement may make more programming errors), and a **Business Risk** (the developer's reputation was key to winning new contracts).

---

## 3. The Risk Management Process
Risk management is an **iterative process** that runs continuously throughout the lifecycle of the project.

```mermaid
graph LR
    ID["1. Risk Identification"] --> AN["2. Risk Analysis"]
    AN --> PL["3. Risk Planning"]
    PL --> MO["4. Risk Monitoring"]
    MO -->|Feedback Loop| ID
    
    style ID fill:#ffebee,stroke:#c62828,stroke-width:2px
    style AN fill:#fff8e1,stroke:#f57f17,stroke-width:2px
    style PL fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
    style MO fill:#e1f5fe,stroke:#0288d1,stroke-width:2px
```

### 3.1 Stage 1: Risk Identification
This stage involves brainstorming and documenting all potential risks. Teams often use checklists based on historical data.

#### The Six Categories of Risks (Sommerville's Checklist):
1.  **Estimation Risks:** Errors in estimating resources, schedules, or sizes (e.g., underestimating the development time or defect repair rate).
2.  **Organizational Risks:** Issues arising from the corporate environment (e.g., company restructuring, budget cuts due to corporate financial issues).
3.  **People Risks:** Team-related problems (e.g., key staff illness, inability to recruit skilled engineers, lack of training).
4.  **Requirements Risks:** Customer-driven changes (e.g., major requirements changes requiring rework, customers failing to understand the impact of changes).
5.  **Technology Risks:** Issues with hardware/software platforms (e.g., database performance bottlenecks, reusable component faults).
6.  **Tools Risks:** Software development environment tools underperforming or failing to integrate.

---

### 3.2 Stage 2: Risk Analysis
In this stage, the project manager assesses the **probability** and **effects (seriousness)** of each identified risk using bands instead of exact numbers.

*   **Risk Probability Bands:** `Insignificant`, `Low`, `Moderate`, `High`, `Very High`.
*   **Risk Effect Bands:**
    *   `Catastrophic`: Threatens the survival of the project.
    *   `Serious`: Causes major schedule delays or performance issues.
    *   `Tolerable`: Delays can be absorbed within allowed contingency reserves.
    *   `Insignificant`: Negligible impact.

#### Example Risk Ranking Table (Sorted by Seriousness):
| Risk Event | Category | Probability | Effect |
| :--- | :--- | :--- | :--- |
| **Organizational budget cuts** | Organizational | Low | **Catastrophic** |
| **Unable to recruit skilled staff** | People | High | **Catastrophic** |
| **Key staff ill at critical times** | People | Moderate | **Serious** |
| **Faults in reusable components** | Technology | Moderate | **Serious** |
| **Major requirements changes** | Requirements | Moderate | **Serious** |
| **Underestimating development time** | Estimation | High | **Serious** |
| **Integration tools failure** | Tools | High | **Tolerable** |
| **Underestimating software size** | Estimation | High | **Tolerable** |

---

### 3.3 Stage 3: Risk Planning
The manager devises strategies to handle key risks (specifically those ranked *Catastrophic* or *Serious*). Strategies fall into three main categories:

1.  **Avoidance Strategies (Reduce Probability):**
    *   *Goal:* Take actions that make it less likely the risk will occur.
    *   *Example:* To avoid defects in reusable components, replace questionable open-source code with components of known commercial reliability.
2.  **Minimization Strategies (Reduce Impact):**
    *   *Goal:* Actions that reduce the damage if the risk occurs.
    *   *Example:* To handle staff illness, reorganize the team so that there is an overlap of responsibilities (cross-training) so members understand each other’s jobs.
3.  **Contingency Plans (Recovery):**
    *   *Goal:* Clear plans of action to execute if the worst happens.
    *   *Example:* If organizational budget cuts strike, prepare a briefing document showing the critical business value of the project to justify maintaining funding.

---

### 3.4 Stage 4: Risk Monitoring
Risk monitoring is the continuous assessment of risks to see if their probability or impact has changed. Managers use specific **indicators** to track risks:

| Risk Type | Potential Indicators / Clues |
| :--- | :--- |
| **Estimation** | Failure to meet intermediate milestones; failure to clear reported defects. |
| **Organizational** | Organizational gossip; lack of action or direction by senior management. |
| **People** | Poor staff morale; poor relationships among team members; high staff turnover. |
| **Requirements** | High frequency of requirements change requests; increasing customer complaints. |
| **Technology** | Late delivery of hardware/support software; high number of technology failures. |
| **Tools** | Reluctance by developers to use tools; complaints about tool performance. |

---

## 4. Risk Management in Agile Development
In Agile development (e.g., Scrum, Kanban), risk management is integrated and **less formal**:
*   **Agile Advantages:** The iterative nature of Agile automatically mitigates **Requirements Risk** (since requirements are re-evaluated every sprint) and **Estimation Risk** (since velocity is tracked dynamically).
*   **Agile Disadvantages:** Because Agile relies heavily on face-to-face communication and features "lightweight" documentation, it is highly sensitive to **People Risk (Staff Turnover)**. If a key developer leaves an Agile team, the lack of written documentation makes it very difficult to maintain continuity and progress.


<div class="page-break"></div>

# Managing People in Software Projects
*(Based on Ian Sommerville, "Software Engineering" - Chapter 22)*

## 1. Introduction: People as the Greatest Asset
The individuals working in a software organization are its greatest assets. Recruiting and retaining talented staff is expensive, and a software project manager's success depends heavily on keeping engineers as productive and motivated as possible. 

Good management achieves productivity by showing **respect** for individuals and assigning responsibilities that match their skills and experience. Project managers must possess "soft skills" to lead and motivate teams effectively.

---

## 2. Four Critical People Management Factors
Project managers must establish a strong relationship with their team by adhering to four fundamental principles:

```mermaid
graph TD
    M["People Management Factors"] --> C["1. Consistency"]
    M --> R["2. Respect"]
    M --> I["3. Inclusion"]
    M --> H["4. Honesty"]

    style M fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
```

1.  **Consistency:** 
    *   Treat all team members in a comparable, fair manner. No member should feel that their contribution is undervalued compared to others.
2.  **Respect:** 
    *   Recognize that different people have different strengths and skills. Managers must respect these differences and provide opportunities for everyone to contribute.
3.  **Inclusion:** 
    *   Ensure that all viewpoints are listened to and taken into account during discussions, including those of the least experienced team members.
4.  **Honesty:** 
    *   Be completely open about project successes and failures. Managers must also be honest about the limits of their own technical knowledge and defer to specialists when necessary. Ignorance should never be covered up.

---

## 3. Motivating People: Maslow’s Hierarchy of Needs
According to Abraham Maslow’s motivation theory, human behavior is driven by satisfying a hierarchy of needs. Lower-level physiological and safety needs must be satisfied before individuals become motivated by higher-level needs.

```mermaid
graph TD
    Level5["Self-Realization Needs (Personal Development, Growth)"]
    Level4["Esteem Needs (Respect, Status, Recognition)"]
    Level3["Social Needs (Sense of Belonging, Co-workers)"]
    Level2["Safety Needs (Job Security, Working Conditions)"]
    Level1["Physiological Needs (Food, Water, Sleep)"]

    Level1 --> Level2
    Level2 --> Level3
    Level3 --> Level4
    Level4 --> Level5

    style Level5 fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
    style Level4 fill:#e1f5fe,stroke:#0288d1,stroke-width:2px
    style Level3 fill:#fff8e1,stroke:#f57f17,stroke-width:2px
```

In modern software organizations, basic needs (physiological and safety) are typically met. Therefore, managers must focus on the top three levels:

*   **Social Needs:**
    *   *Approach:* Provide social spaces (e.g., Google's offices) and arrange face-to-face team-building events early in projects, especially for remote or hybrid teams, to build relationships.
*   **Esteem Needs:**
    *   *Approach:* Offer public recognition of achievements and ensure salaries match skills, experience, and market value.
*   **Self-Realization Needs:**
    *   *Approach:* Delegate autonomy, assign demanding (but achievable) tasks, and offer training opportunities to learn new skills.

---

## 4. Case Study: Motivating a Demotivated Team Member (Alice & Dorothy)
*   **Context:** Alice is managing a team of six developers building assistive technology products.
*   **The Issue:** Dorothy, an expert in hardware interfacing, starts arriving late, her work quality declines, and she stops communicating.
*   **Root Cause:** Dorothy expected to work on hardware interfacing. However, the product direction shifted to pure software programming (writing C code). Dorothy feared her hardware skills were stagnating, which would hurt her future career prospects.
*   **Alice’s Solution:** Instead of firing Dorothy or ignoring the issue, Alice:
    1.  Addressed the issue immediately through informal, direct communication.
    2.  Framed the software experience as a positive career step to broaden Dorothy’s skill set.
    3.  Granted Dorothy more design autonomy.
    4.  Organized software engineering training courses to help Dorothy feel competent and develop new skills.

---

## 5. Psychological Personality Classifications (Bass & Dunteman)
A person’s personality type significantly influences what motivates them. Bass and Dunteman classified professional workers into three dominant types:

1.  **Task-Oriented People:**
    *   *Motivation:* The work itself. In software, these engineers are driven by the intellectual challenge of coding, designing, and solving complex technical problems.
    *   *Preference:* Usually prefer to work individually.
2.  **Self-Oriented People:**
    *   *Motivation:* Personal success, recognition, and career progression. They view software development as a vehicle to achieve personal goals (e.g., getting a promotion or raise).
    *   *Preference:* Usually prefer to work individually.
3.  **Interaction-Oriented People:**
    *   *Motivation:* The presence and actions of co-workers. They enjoy collaboration, user interface design, and social communication.
    *   *Preference:* Thrive in group settings. (Studies show women are statistically more likely to fall into this category and are often highly effective communicators).

> [!TIP]
> **Personality Dynamism:** Dominant motivation types can shift. For instance, technical task-oriented staff who feel poorly compensated can become self-oriented. Conversely, a highly cohesive group dynamic can help self-oriented individuals become more interaction-oriented.

---

## 6. The People Capability Maturity Model (P-CMM)
*   **Definition:** A maturity framework for assessing how well large organizations manage staff development and optimize people management processes.
*   **Scope:** Best suited to large, structured organizations rather than small, informal companies.


<div class="page-break"></div>

# Teamwork in Software Projects
*(Based on Ian Sommerville, "Software Engineering" - Chapter 22)*

## 1. Introduction: Team Size and Dynamics
Most professional software is developed by teams rather than individuals. For large systems, teams are split into smaller groups to prevent communication bottlenecks.
*   **Optimal Group Size:** 
    *   The ideal size for a software engineering group is **4 to 6 members**.
    *   A group should **never exceed 12 members**.
    *   *Why?* Small groups minimize communication overhead, allow everyone to know each other, and make consensus-based meetings easier to manage.

---

## 2. Group Cohesiveness: Definition, Benefits, and Building
In a **cohesive group**, members view the group's success as more important than their individual goals. Cohesive teams are loyal to one another, share goals, and protect the team from outside interference, making them highly robust.

### 2.1 Benefits of Group Cohesiveness
1.  **Consensus Quality Standards:** The group establishes its own quality standards. Because these are agreed upon by consensus, members are far more likely to follow them compared to externally imposed rules.
2.  **Mutual Learning & Support:** Team members work closely and learn from each other. Ignorance is not punished; instead, mutual learning minimizes inhibitions.
3.  **Knowledge Sharing & Continuity:** If a member leaves, others can easily take over their tasks, maintaining project momentum and reducing key-person dependency.
4.  **Collective Improvement:** Cohesive teams practice collective ownership. They collaborate to refactor code and fix bugs, regardless of who originally wrote the code.

```mermaid
graph TD
    Cohesion["Group Cohesiveness"] --> Standards["Consensus Quality Standards"]
    Cohesion --> Learning["Mutual Learning & Support"]
    Cohesion --> Continuity["Knowledge Sharing & Continuity"]
    Cohesion --> Ownership["Collective Ownership / Refactoring"]
    
    style Cohesion fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
```

### 2.2 Case Study: Fostering Team Spirit (Alice's Team)
Alice promotes cohesiveness through targeted activities:
*   **Inclusive Decision Making:** Involving team members in product specification (e.g., asking them to interview their own elderly family members to brainstorm ideas).
*   **Social Integration:** Organizing monthly informal team lunches where she shares organizational news, and members discuss their progress.
*   **Off-site "Away Days":** Setting up two-day offsite technology-updating sessions. Team members present new tech topics to their peers, combining learning with social interaction.

---

## 3. Group Composition: Selecting the Right Mix
Managers must balance technical skills and complementary personality types. Selecting a team solely based on technical ability can lead to clashing egos ("competing engineers" who rewrite each other's code).

### 3.1 Balancing Personality Types (Bass & Dunteman)
An ideal team features a mix of complementary personalities to drive different aspects of the project:
*   **Task-Oriented Members:** Provide technical strength and solve the core problems.
*   **Self-Oriented Members:** Drive the project forward to meet deadlines and achieve successful delivery.
*   **Interaction-Oriented Members:** Act as social facilitators, detect early interpersonal conflicts, and keep team communication open.

#### Alice's Group Composition Case Study:
*   *Alice:* Self-oriented (manager driving project success for promotion).
*   *Brian, Fiona, Fred:* Task-oriented (technical developers).
*   *Chun, Ed, Hassan:* Interaction-oriented (facilitating group communication).
*   *Dorothy:* Self-oriented (hardware engineer, whose mismatch in tasks caused a motivation drop).

---

## 4. Group Organization Styles
The way a group is organized determines technical leadership, decision-making, and communication flow.

```mermaid
graph TD
    Org["Group Organization"] --> Informal["Informal Groups (Agile)"]
    Org --> Hierarchical["Hierarchical Groups (Traditional)"]

    style Org fill:#e1f5fe,stroke:#0288d1,stroke-width:2px
```

### 4.1 Informal Groups (Agile Style)
*   **Structure:** Flat structure. The team leader is a participant in development, and decisions are made by consensus.
*   **Agile Approach:** Agile teams are always informal. Schedule and work allocation decisions are devolved directly to team members.
*   **Pros:** Highly effective for experienced, competent teams. Promotes high cohesion, speed, and shared responsibility.
*   **Cons:** Hindrance if the team is inexperienced, as a lack of direction can lead to zero coordination and project failure.

### 4.2 Hierarchical Groups (Traditional Style)
*   **Structure:** Top-down structure. The leader has formal authority, makes the decisions, and directs the work.
*   **Pros:** Fast decision-making; works well for highly structured, predictable, and modular systems (e.g., military software).
*   **Cons:** Fails for complex software engineering because:
    1.  Software changes require cross-level negotiation, which hierarchy slows down.
    2.  Junior staff often understand modern technologies better than senior managers, but top-down communication ignores their insights, causing frustration.

---

## 5. Group Communications
Effective communication is essential for tracking progress, sharing design updates, and strengthening team relationships.

### 5.1 Factors Affecting Communication
1.  **Group Size ($n$):** 
    *   The number of one-way communication links grows quadratically: **$Link Count = n \times (n - 1)$**.
    *   For a team of 8, there are 56 pathways, making complete communication difficult. Managers and senior staff tend to dominate, intimidating junior members.
2.  **Group Structure:** Informal groups communicate much better than hierarchical ones. Hierarchy tends to restrict communication to up-and-down channels, causing silos between subsystems.
3.  **Group Composition:** Clashing personality types inhibit communication. Mixed-sex groups generally communicate better than single-sex groups, with women often acting as interaction controllers.
4.  **Physical Environment:** Standard open-plan offices cause distractions. The best environment is a mix of private offices (for high-concentration programming) and shared spaces (for collaboration).
5.  **Communication Channels:** Formal documents and long emails are inefficient. Effective communication is two-way and informal (e.g., discussions over coffee, teleconferences, and collaborative wikis/blogs for remote teams).


<div class="page-break"></div>

# Project Planning: Software Pricing
*(Based on Ian Sommerville, "Software Engineering" - Chapter 23)*

## 1. Introduction: Pricing in Practice vs. Theory
In theory, the price of a software system developed for a customer is simple:
$$\text{Price} = \text{Development Cost} + \text{Desired Profit}$$

In practice, however, the relationship between development cost and the price quoted to a customer is highly complex. Calculations must take into account broader organizational, economic, political, and business factors.

### 1.1 Pricing Scenario (PharmaSoft Case Study)
*   **The Situation:** PharmaSoft is a small company with 10 engineers. It has just finished a project and only has work for 5 engineers. However, it is preparing to bid for a massive, highly profitable 30 person-year contract starting in 12 months.
*   **The Opportunity:** A short-term project arises requiring 6 people for 10 months. The actual cost (including overheads) is estimated at $1.2 million.
*   **The Strategy:** PharmaSoft bids a low price of $0.8 million. 
*   **The Rationale:** Although it loses $400,000 on this project, the discount allows it to retain its specialist staff during the 12-month gap, ensuring it has the capacity to win and execute the major future contract.

---

## 2. Factors Affecting Software Pricing
Project managers must evaluate five core non-technical factors when calculating the quoted price for a system:

| Factor | Description & Pricing Impact |
| :--- | :--- |
| **1. Contractual Terms** | If the customer allows the developer to retain ownership of the source code and reuse it in other products, the developer may reduce the price because of the code's long-term commercial value. |
| **2. Cost Estimate Uncertainty** | If the team is unsure of its cost estimate (e.g., due to unfamiliar technology), the manager will increase the price by adding a contingency buffer to absorb unexpected costs. |
| **3. Financial Health** | A company experiencing financial difficulties may quote a break-even or loss-making price to win a contract. Maintaining cash flow and keeping staff employed is more important than profit when trying to prevent bankruptcy. |
| **4. Market Opportunity** | A developer may quote a very low price to break into a new market segment, gain domain experience, or build a reputation. Low short-term profits are traded for high long-term returns. |
| **5. Requirements Volatility** | If requirements are highly volatile, the developer may bid a low price to win the contract, planning to charge high profit-margin fees later for every requirements change request. |

---

## 3. The "Pricing to Win" Strategy
**Pricing to win** is an approach where a company estimates the maximum budget the customer expects to pay and sets their bid price to match that expectation, rather than basing it on development cost estimates.

```mermaid
graph TD
    Bid["Pricing to Win Approach"] --> Budget["Target Quote: Match Client's Expected Budget"]
    Budget --> Negotiate["Negotiate Requirements to Fit the Budget"]
    Negotiate --> Deliver["Deliver Core/Basic Functionality First"]
    Deliver --> Spread["Spread Advanced Features Over Future Releases"]

    style Bid fill:#ffebee,stroke:#c62828,stroke-width:2px
```

### 3.1 Advantages of Pricing to Win
Although it may appear unbusinesslike or controversial, "pricing to win" offers mutual benefits to both buyers and developers:
1.  **Cost is the Fixed Factor:** In many projects, the budget is fixed while the requirements are flexible. The buyer and seller negotiate functionality so that the project remains within budget.
2.  **Prevents Scope Creep:** Requirements that are difficult to implement and extremely expensive are negotiated out of the initial scope.
3.  **Promotes Software Reuse:** To stay within the budget constraint, developers are forced to reuse existing libraries and components.
4.  **Phased Spending:** The client can spread costs across multiple fiscal years by releasing the software in incremental versions, budgeting for additional features later.

### 3.2 Case Study: Fuel Delivery System (OilSoft)
*   OilSoft bids for a contract to build a fuel scheduling system for an oil company.
*   There is no detailed requirements document. OilSoft estimates that a price of $900,000 is competitive and fits the client's budget.
*   After winning the contract, OilSoft negotiates the detailed system specification with the client so that only the essential core scheduling functionality is built for $900,000. Less critical features are postponed to future paid updates.


<div class="page-break"></div>

# Plan-Driven Development
*(Based on Ian Sommerville, "Software Engineering" - Chapter 23)*

## 1. Introduction: What is Plan-Driven Development?
**Plan-driven (or plan-based) development** is a traditional software engineering management approach where the development process is planned out in exhaustive detail before work begins. 

A comprehensive project plan is created to record:
*   The work to be done (tasks and activities).
*   Who is responsible for each task.
*   The development schedule (deadlines, milestones).
*   The work products (deliverables).

Project managers use this plan as a key tool for decision-making and as a baseline to measure project progress.

### 1.1 The Plan-Driven vs. Agile Balance
While Agile projects delay planning decisions to avoid early locking, plan-driven development resolves constraints and dependencies up-front:

*   **Pros of Plan-Driven:** Discovers potential issues, resource clashes, and team dependencies *before* the project starts, allowing organizations to allocate resources (staff, office space, other projects) effectively.
*   **Cons of Plan-Driven:** High risk of unnecessary rework. Early planning assumptions often turn out to be wrong because requirements, technologies, and business environments change during development.

#### Finding the Right Mix:
```mermaid
graph LR
    Agile["Mostly Agile<br>(Small/Medium Info Systems, Rapid Markets)"] --- Hybrid["Sensible Mix<br>(Depends on size, domain, and skills)"]
    Hybrid --- PlanDriven["Mostly Plan-Driven<br>(Safety-Critical, Multi-site, Certified Systems)"]
```

---

## 2. Structure of a Project Plan
The details of a project plan vary, but it typically contains the following seven sections:

1.  **Introduction:** Describes the project objectives and defines constraints (e.g., budget, delivery deadline) affecting project management.
2.  **Project Organization:** Outlines how the development team is organized, the people involved, and their specific roles.
3.  **Risk Analysis:** Identifies potential project risks, their probabilities, and mitigation/reduction strategies.
4.  **Hardware and Software Resource Requirements:** Specifies the required hardware and tools, purchase schedules, and delivery dates.
5.  **Work Breakdown:** Breaks the project into individual activities, specifying inputs and outputs for each task.
6.  **Project Schedule:** Lists dependencies between activities, milestones, and resource allocation.
7.  **Monitoring and Reporting Mechanisms:** Defines which progress reports are produced, when they are due, and the monitoring mechanisms used.

### 2.1 Supplementary Project Plans
In addition to the main project plan, managers of large, complex systems develop specialized supplementary plans:

| Supplement Plan | Description |
| :--- | :--- |
| **Configuration Management Plan** | Outlines version control procedures, codeline structures, and change-control processes. |
| **Deployment Plan** | Describes how the system (hardware and software) will be installed at the customer's site, including data migration policies. |
| **Maintenance Plan** | Estimates long-term maintenance requirements, team sizes, and projected support costs. |
| **Quality Plan** | Defines the quality standards, reviews, audits, and procedures the team must follow. |
| **Validation Plan** | Outlines the testing approach, resources, tools, and schedule for system validation. |

---

## 3. The Project Planning Process
Project planning is an iterative loop. It starts with an initial plan during project startup and is revised throughout the development lifecycle to reflect schedule, requirements, and risk changes.

### 3.1 Workflow of the Planning Process
The planning process starts by identifying constraints, assessing risks, and defining milestones and deliverables:
*   **Milestone:** A point in the schedule used to assess progress (e.g., "Handover of design document"). Milestones have no customer delivery requirement.
*   **Deliverable:** A concrete work product delivered directly to the customer (e.g., "Requirements Specification document").

The planning workflow is illustrated in the diagram below:

![The Project Planning Process](Images/planning-process.png)

### 3.2 Handling Deviations and Slippages
*   **Pessimistic Scheduling:** Managers should make realistic, pessimistic assumptions rather than optimistic ones. Delays always occur; plans must include contingency buffers to absorb them.
*   **Minor Slippages:** Progress is reviewed every 2–3 weeks. Discrepancies are adjusted in the plan.
*   **Serious Slippages / Problems:** 
    1.  Initiate risk mitigation actions.
    2.  Re-plan the project (which may require renegotiating budget, schedule, or features with the customer).
    3.  If renegotiation fails, hold a formal **technical review** to find alternative technical approaches.
*   **Project Cancellation:** If technical reviews show no viable path forward, or if the customer's business objectives shift during the years-long development cycle, management may decide to cancel the project.


<div class="page-break"></div>

# Project Scheduling
*(Based on Ian Sommerville, "Software Engineering" - Chapter 23)*

## 1. Overview of Project Scheduling
**Project scheduling** is the process of deciding how the overall work in a project will be organized as separate tasks, and when and how these tasks will be executed. 

Scheduling involves estimating:
*   The calendar time needed to complete each task.
*   The effort required (measured in person-days or person-months).
*   Who will be assigned to work on each task.
*   The hardware and software resources required (e.g., system simulator time or specialist hardware access).

An initial project schedule is created during the **project startup phase** and is continually refined throughout development.

---

## 2. Scheduling in Plan-Driven Projects
Plan-driven scheduling involves breaking the total work down into discrete, manageable tasks and estimating resource requirements:

```mermaid
graph TD
    Req["Software Requirements & Design Info"] --> ID_Act["1. Identify Activities"]
    ID_Act --> ID_Dep["2. Identify Activity Dependencies"]
    ID_Dep --> Est["3. Estimate Resources"]
    Est --> Alloc["4. Allocate People to Activities"]
    Alloc --> Charts["5. Create Project Schedule Charts (Bar/Gantt)"]

    style Req fill:#e1f5fe,stroke:#0288d1,stroke-width:2px
    style Charts fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
```

*   **Task Duration Limits:** 
    *   Tasks should normally last **at least 1 week** and **no longer than 2 months** (maximum 6 to 8 weeks).
    *   *Why?* Subdividing tasks into smaller units causes excessive administrative overhead in re-planning and tracking. Tasks longer than 8 weeks are too large to monitor effectively and should be split into smaller subtasks.
*   **Parallelism:** Tasks are carried out in parallel where possible. Managers must coordinate these parallel tracks to optimize the workforce and avoid critical dependency delays.
*   **Contingency Estimation:** 
    *   Project schedules must assume things will go wrong (e.g., staff illness, hardware failure, component delays).
    *   *Rule of Thumb:* Estimate the schedule assuming nothing will go wrong, then add **30% to 50% extra contingency buffer** to cover anticipated and unanticipated problems.

---

## 3. Visualizing Project Schedules
Schedules are usually managed in software planning tools (like Microsoft Project or Basecamp) and visualized in three main formats:

### 3.1 Tabular representation
Tasks, estimated durations, efforts, and dependencies are recorded in a spreadsheet format:

![Tasks, Durations, and Dependencies](Images/23.5.png)

### 3.2 Gantt / Calendar-Based Bar Charts
Bar charts show when tasks are scheduled to start and end relative to a calendar, along with milestones and staff assignments:

![Activity Bar Chart](Images/23.6.png)

### 3.3 Activity Networks
Activity networks present the project schedule as a directed graph. They show which tasks can run in parallel and which must execute in sequence due to dependencies. The **critical path** is the longest sequence of dependent tasks, which defines the absolute minimum duration of the project.

Using the task table in Figure 23.5, we can visualize the Activity Network as follows:

```mermaid
graph LR
    Start([Start]) --> T1["T1 (10d)"]
    Start --> T2["T2 (15d)"]
    Start --> T4["T4 (10d)"]
    
    T1 --> M1{M1}
    
    M1 --> T3["T3 (15d)"]
    M1 --> T5["T5 (10d)"]
    
    T2 --> M4{M4}
    T1 --> M4
    M4 --> T6["T6 (5d)"]
    
    T4 --> M2{M2}
    M2 --> T7["T7 (20d)"]
    
    T3 --> M5{M5}
    T6 --> M5
    M5 --> T8["T8 (25d)"]
    
    T7 --> M6{M6}
    T8 --> M6
    M6 --> T9["T9 (15d)"]
    
    T9 --> M7{M7}
    M7 --> T10["T10 (15d)"]
    M7 --> T11["T11 (10d)"]
    
    T10 --> M8{M8}
    T11 --> M8
    M8 --> T12["T12 (10d)"]
    T12 --> Finish([Finish])
    T5 --> Finish
    
    style Start fill:#ffebee,stroke:#c62828,stroke-width:2px
    style Finish fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
```

---

## 4. Key Scheduling Concepts

### 4.1 Milestones vs. Deliverables
*   **Milestones:** 
    *   Logical endpoints of a project stage used to review progress.
    *   *Characteristic:* Internal to the project, documented by a brief internal progress report or email. They do not require a delivery to the customer (e.g., Milestone M3 marks the completion of T2 and T4).
*   **Deliverables:** 
    *   Substantial work products delivered directly to the customer.
    *   *Characteristic:* Defined in the contract, and used by the customer to assess project progress (e.g., a formal Requirements Specification document).

### 4.2 Effort vs. Duration
*   **Effort < Duration:** People assigned to the task are not working full-time on it (e.g., they have other tasks or projects).
*   **Effort > Duration:** Multiple team members are assigned to work on the task simultaneously to speed up completion.

---

## 5. Staff Allocation and Resource Bottlenecks
Managers map staff assignments to tasks using resource charts:

![Staff Allocation Chart](Images/23.7.png)

*   **Part-time Work:** Shown on staff allocation charts using a diagonal line crossing the bar.
*   **Specialist Bottlenecks:** Projects often share specialized staff (e.g., database performance experts or hardware interfaces specialists like Mary). 
    *   *Risk:* If Project A is delayed while a specialist is working on it, Project B (which is waiting for the same specialist) will also face delays because the specialist is unavailable.
*   **Staff Reassignment Delays:** If Task T is delayed, the staff allocated to it might be temporarily assigned to Work W on another project. When Task T is ready to resume, those developers cannot be immediately pulled back until they finish Work W, resulting in a compounding delay cascade.


<div class="page-break"></div>

# Agile Planning
*(Based on Ian Sommerville, "Software Engineering" - Chapter 23)*

## 1. Introduction: Iterative and Flexible Planning
Agile software development is an iterative approach where systems are developed and delivered to customers in small increments. Unlike plan-driven development, the features of these increments are not locked in advance. Instead, they are decided dynamically during development based on changing customer priorities and team progress.

---

## 2. The Two Stages of Agile Planning
Agile projects split planning into two distinct time horizons:

```mermaid
graph TD
    Startup["1. Release Planning (Startup Phase)"] -->|Scope: Several Months| Releases["Determine features & order for final release"]
    DevPlan["2. Iteration Planning (Development Phase)"] -->|Scope: 2-4 Weeks| Increments["Plan tasks & deliverable system increment"]

    style Startup fill:#ffebee,stroke:#c62828,stroke-width:2px
    style DevPlan fill:#e1f5fe,stroke:#0288d1,stroke-width:2px
```

1.  **Release Planning:** Looks ahead several months. The customer and development team decide on the broad features to be included in the next major release of the system.
2.  **Iteration Planning:** Focuses on the immediate future. The team plans the next system increment (typically representing **2 to 4 weeks** of development work).

---

## 3. The "Planning Game" Workflow
The **Planning Game** (originally from Extreme Programming) is a collaborative process between developers and customers to estimate and schedule features using **User Stories**:

```mermaid
graph TD
    Identify["1. Story Identification (Collaborative)"] --> Estimate["2. Initial Estimation (Relative Point Allocation)"]
    Estimate --> RelPlan["3. Release Planning (Select Stories for Major Release)"]
    RelPlan --> IterPlan["4. Iteration Planning (Select Stories for 2-3 Week Cycle)"]
    IterPlan --> TaskPlan["5. Task Planning (Break Stories into Tasks & Sign-up)"]

    style Identify fill:#f3e5f5,stroke:#8e24aa,stroke-width:2px
    style TaskPlan fill:#e8f5e9,stroke:#2e7d32,stroke-width:2px
```

### 3.1 Step 1: User Story Identification
*   Developers and customers co-write user stories representing required functionality.

### 3.2 Step 2: Initial Estimation (Relative Points)
*   Instead of estimating exact hours, the team uses **Relative Ranking**. 
*   They compare stories in pairs to decide which takes more effort.
*   They allocate notional **Story Points** (e.g., 2 points for simple tasks, 8 points for complex ones).
*   **Velocity:** The number of story points the team can implement per day. Velocity is estimated from past experience or by trialing a few initial stories, and is refined over time.
$$\text{Total Effort (person-days)} = \frac{\text{Total Story Points}}{\text{Velocity}}$$

### 3.3 Step 3: Release Planning
*   The customer selects and orders stories for the release. If the total points exceed the capacity for the selected release date, stories are pruned or added.

### 3.4 Step 4: Iteration Planning
*   Stories are selected for the upcoming 2–3 week iteration based on the team's velocity.

### 3.5 Step 5: Task Planning (Within an Iteration)
At the start of each iteration, developers break down stories into **Development Tasks**:
*   **Task Size:** A development task must take **between 4 and 16 hours**.
*   **Pull Model (Sign-up):** Individual developers sign up for the tasks they wish to implement, rather than being assigned work by a manager.

#### Benefits of Developer Sign-up:
1.  **Shared Overview:** The entire team reviews all tasks, improving coordination and highlighting dependencies.
2.  **Ownership and Motivation:** Selecting their own tasks gives developers a sense of ownership, increasing motivation and accountability.

---

## 4. Progress Review and Timeboxing (The Halfway Rule)
Agile planning enforces strict timeboxing. Sprints are completed on schedule, even if some features remain unfinished.

*   **The Halfway Rule:** Iteration progress is reviewed exactly halfway through the cycle. 
    *   *Rule:* Half of the story points and tasks must be finished. (e.g., in a sprint with 24 story points and 36 tasks, **12 story points and 18 tasks** must be complete).
    *   *Slippage Action:* If the team is behind, they do not extend the schedule. Instead, they immediately negotiate with the customer to **remove unfinished stories** from the increment.

> [!WARNING]
> **Impact on Customers:** While timeboxing ensures a working software increment is delivered on time, reducing the scope can disrupt customer business plans if they must adapt to incomplete software releases.

---

## 5. Limitations and Challenges of Agile Planning
1.  **High Customer Reliance:** The planning game depends on the constant availability and active involvement of customer representatives. If customers prioritize other work, planning breaks down.
2.  **Unfamiliarity:** Customers accustomed to traditional, detailed contract specifications may find the flexible, story-based planning game difficult to adopt.
3.  **Scaling Constraints:** Agile planning relies on close, face-to-face communication. It works best with small, stable, and co-located teams. For large, distributed, or high-turnover teams, collaborative planning becomes impractical, requiring a return to traditional plan-driven management.


<div class="page-break"></div>

# Estimation Techniques in Software Projects
*(Based on Ian Sommerville, "Software Engineering" - Chapter 23)*

## 1. Introduction: The Difficulty of Estimation
Software cost and schedule estimation is one of the most challenging project management tasks. During the early stages of a project, managers must make estimates based on incomplete, loosely defined requirements. 

Furthermore, factors like unfamiliar platforms, new development technology, and undefined team skill levels introduce significant uncertainties.

### 1.1 The Cone of Uncertainty
In the startup phase of a project, estimates have a wide margin of error. Boehm discovered that initial effort estimates ($x$) can range from **$0.25x$ to $4x$** of the actual effort spent. As development progresses and requirements, design, and code are completed, the margin of error narrows (represented by the "Cone of Uncertainty").

![Estimate Uncertainty](Images/23.9.png)

---

## 2. Types of Estimation Techniques

### 2.1 Experience-Based Techniques
*   **Definition:** The estimate of future effort is based on the manager's informed judgment and historical data from previous projects in the same application domain.
*   **Best Practice:** Use group estimation (e.g., Wideband Delphi). Different team members explain their estimates, highlighting factors others might have missed, and iterate toward a consensus estimate.
*   **Limitation:** Fails when the project uses unfamiliar technologies, design methods, or frameworks (e.g., new web service APIs, HTML5), as past experience is no longer relevant.

### 2.2 Algorithmic Cost Modeling
*   **Definition:** Uses a mathematical formula to predict project effort based on estimated product size, complexity, and process/team attributes.
*   **Formula Origin:** Developed by analyzing the attributes and actual costs of completed historical projects to find a best-fit mathematical curve.

---

## 3. The Algorithmic Cost Modeling Formula
Most algorithmic models calculate project effort using this fundamental equation:

$$\text{Effort} = A \times \text{Size}^B \times M$$

Where:
*   **Effort:** Expressed in person-months (PM).
*   **A (Constant):** Represents organizational productivity, depending on local development practices and the type of software being built.
*   **Size:** The estimated code size (usually in **KLOC** - Thousands of Lines of Source Code) or functional size (Function Points / Application Points).
*   **B (Complexity Exponent):** Represents the complexity of the software and typically lies between **1.0 and 1.5**. 
    *   If $B = 1$, the effort scales linearly.
    *   If $B > 1$, there is a **diseconomy of scale** (e.g., doubling size requires *more* than double the effort due to increased communication links, integration issues, and configuration management complexity).
*   **M (Multiplier):** A product of cost drivers that adjust the effort based on team experience, reliability/safety requirements, tool support, and platform familiarity.

---

## 4. Software Productivity Note
*   **Definition:** Software productivity is the average development work completed per unit time (e.g., lines of code/month).
*   **Challenge:** It is difficult to compare individual developer productivity because the same functionality can be written in many ways, and code quality is subjective. Productivity metrics are only reliable when used across large groups.

---

## 5. COCOMO (Constructive Cost Model)
COCOMO is the most widely used algorithmic cost model, originally proposed by Barry Boehm.

### 5.1 The Three Project Modes in Basic COCOMO 81
1.  **Organic Mode:** Small, stable teams working on well-understood problems in a familiar environment (e.g., standard data processing systems).
2.  **Semi-detached Mode:** Intermediate complexity. Team members have mixed experience, and the software contains both familiar and new components (e.g., database management systems, compilers).
3.  **Embedded Mode:** High complexity. Tightly coupled to hardware and software constraints, strict operational requirements, and regulations (e.g., flight control systems).

### 5.2 Basic COCOMO Coefficients
$$\text{Effort (E)} = a \times (\text{KLOC})^b \quad [\text{Person-Months}]$$
$$\text{Development Time (D)} = c \times (E)^d \quad [\text{Months}]$$

| Project Mode | $a$ | $b$ | $c$ | $d$ |
| :--- | :--- | :--- | :--- | :--- |
| **Organic** | 2.4 | 1.05 | 2.5 | 0.38 |
| **Semi-detached** | 3.0 | 1.12 | 2.5 | 0.35 |
| **Embedded** | 3.6 | 1.20 | 2.5 | 0.32 |

---

## 6. Solved Numerical Examples

### **Problem Statement**
A software development project is estimated to have a size of **250 KLOC**. 
Calculate the **Effort**, **Development Time**, and **Average Staffing Requirement** for:
1.  Organic Mode
2.  Semi-detached Mode
3.  Embedded Mode

---

### **1. Organic Mode Calculation**
*   **KLOC** = 250
*   Formula: $E = 2.4 \times (250)^{1.05}$
$$E = 2.4 \times 329.08 \approx \mathbf{789.79 \text{ Person-Months}}$$

*   Formula: $D = 2.5 \times (789.79)^{0.38}$
$$D = 2.5 \times 12.63 \approx \mathbf{31.57 \text{ Months}}$$

*   **Average Staffing (S):**
$$S = \frac{\text{Effort}}{\text{Development Time}} = \frac{789.79}{31.57} \approx \mathbf{25.02 \text{ Persons}}$$

---

### **2. Semi-detached Mode Calculation**
*   **KLOC** = 250
*   Formula: $E = 3.0 \times (250)^{1.12}$
$$E = 3.0 \times 494.31 \approx \mathbf{1482.93 \text{ Person-Months}}$$

*   Formula: $D = 2.5 \times (1482.93)^{0.35}$
$$D = 2.5 \times 12.92 \approx \mathbf{32.30 \text{ Months}}$$

*   **Average Staffing (S):**
$$S = \frac{\text{Effort}}{\text{Development Time}} = \frac{1482.93}{32.30} \approx \mathbf{45.91 \text{ Persons}}$$

---

### **3. Embedded Mode Calculation**
*   **KLOC** = 250
*   Formula: $E = 3.6 \times (250)^{1.20}$
$$E = 3.6 \times 748.20 \approx \mathbf{2693.52 \text{ Person-Months}}$$

*   Formula: $D = 2.5 \times (2693.52)^{0.32}$
$$D = 2.5 \times 12.56 \approx \mathbf{31.40 \text{ Months}}$$

*   **Average Staffing (S):**
$$S = \frac{\text{Effort}}{\text{Development Time}} = \frac{2693.52}{31.40} \approx \mathbf{85.78 \text{ Persons}}$$

---

## 7. Key Limitations of Algorithmic Cost Modeling
1.  **Size Estimation Difficulty:** Early in the project, it is highly difficult to predict the exact size of the code (KLOC) because design choices (such as database reuse vs. custom development) haven't been finalized.
2.  **Subjectivity of Cost Drivers:** Determining complexity exponents ($B$) and multipliers ($M$) relies on subjective human judgment, which can vary significantly between different modelers.
3.  **Need for Calibration:** Models perform best when calibrated using local historical data, but very few organizations collect project metrics in a format that supports calibration.


<div class="page-break"></div>

# Unit 4 Exam Question & Answer Guide
*(Comprehensive Guide Solving Past Exam Questions with Model Answers and Calculations)*

This guide contains structured solutions to past exam questions for Unit 4, referencing the detailed notes files created in the workspace.

---

## Question 1: Draw a bar chart (Gantt chart) for the following task schedule starting on 1/1/2022. [5 Marks]

### **Task Schedule Table**
| Task | Effort (Person-days) | Duration (Days) | Dependencies |
| :---: | :---: | :---: | :---: |
| **T1** | 10 | 10 | None (Starts immediately) |
| **T2** | 5 | 5 | None (Starts immediately) |
| **T3** | 9 | 10 | T1 (M1) |
| **T4** | 6 | 10 | None (Starts immediately) |
| **T5** | 8 | 20 | T2, T4 (M2) |

---

### **1.1 Schedule Analysis & Date Calculations**
*   **Start Date:** 1/1/2022.
*   **T1:** Starts 1/1/2022, runs for 10 days. Finishes on **10/1/2022**. Milestone **M1** is reached.
*   **T2:** Starts 1/1/2022, runs for 5 days. Finishes on **5/1/2022**.
*   **T4:** Starts 1/1/2022, runs for 10 days. Finishes on **10/1/2022**.
*   **Milestone M2:** Requires both T2 and T4 to complete. Since T4 finishes on 10/1/2022, milestone **M2** is reached on **10/1/2022**.
*   **T3:** Depends on T1 (M1). Starts on **11/1/2022**, runs for 10 days. Finishes on **20/1/2022**.
*   **T5:** Depends on T2 and T4 (M2). Starts on **11/1/2022**, runs for 20 days. Finishes on **30/1/2022**.

---

### **1.2 Calendar Bar Chart (Gantt Chart Representation)**
```text
Dates (Jan 2022): 1..5....10...15...20...25...30
T1 [==========] (Ends 10/1 - M1)
T2 [=====] (Ends 5/1)
T4 [==========] (Ends 10/1)
M2            * (Reached 10/1)
T3            [==========] (Starts 11/1, Ends 20/1)
T5            [====================] (Starts 11/1, Ends 30/1)
```

---

## Question 2: Cost and Effort Estimation Numerical [5 Marks]
**Problem:** Consider 7 functions with their estimated lines of code. Average productivity based on historical data is **620 LOC/pm** and labor rate is **Rs. 8,000 per month**. Find the total estimated project cost and effort.
*   **Function Sizes:** F1 = 2340, F2 = 5380, F3 = 6800, F4 = 3350, F5 = 4950, F6 = 2140, F7 = 8400.

### **Step-by-Step Solution:**
1.  **Calculate Total Lines of Code (LOC):**
$$\text{Total LOC} = 2340 + 5380 + 6800 + 3350 + 4950 + 2140 + 8400$$
$$\text{Total LOC} = \mathbf{33,360 \text{ Lines of Code}}$$

2.  **Calculate Effort (Person-Months):**
$$\text{Effort} = \frac{\text{Total LOC}}{\text{Productivity}} = \frac{33,360}{620}$$
$$\text{Effort} \approx \mathbf{53.81 \text{ Person-Months}}$$

3.  **Calculate Total Project Cost:**
$$\text{Total Cost} = \text{Effort} \times \text{Labor Rate}$$
$$\text{Total Cost} = 53.81 \text{ PM} \times \text{Rs. } 8,000/\text{Month}$$
$$\text{Total Cost} = \mathbf{\text{Rs. } 430,480}$$

*   **Final Answer:** Estimated Effort = **53.81 Person-Months**, Estimated Project Cost = **Rs. 430,480**.

---

## Question 3: Taking the example of an RFID-Based Attendance Management System, write the project plan components. [5 Marks]
*   **Related Notes:** [6.Plan-Driven-Development.md](6.Plan-Driven-Development.md)

Applying the 7 project plan sections to an RFID Attendance System:
1.  **Introduction:** 
    *   *System Goal:* Create an automated system that registers student attendance when their RFID cards scan at classroom doors.
    *   *Constraints:* Must be delivered in 4 months, budget limit of Rs. 2,00,000.
2.  **Project Organization:**
    *   *Team Roles:* 1 Project Manager (Liaison), 1 Hardware Engineer (RFID reader installation & testing), 2 Software Developers (Database and web portal programming), 1 QA tester.
3.  **Risk Analysis:**
    *   *Identified Risk:* Delay in hardware delivery (RFID card readers).
    *   *Mitigation:* Order readers in Week 1; simulate hardware using software simulators during early software coding.
4.  **Hardware and Software Resource Requirements:**
    *   *Hardware:* 10 RFID scanner modules, 500 blank RFID student cards, 1 central database server.
    *   *Software:* MySQL database, Python (for reading serial ports), React.js (for the web attendance dashboard).
5.  **Work Breakdown Structure (WBS):**
    *   *Activities:* WBS 1: Hardware installation; WBS 2: Database schema design; WBS 3: UI integration; WBS 4: System validation testing.
6.  **Project Schedule:**
    *   Define milestones: M1 (Hardware installed - Week 6), M2 (Database integrated - Week 10), M3 (System Testing Complete - Week 14).
7.  **Monitoring and Reporting Mechanisms:**
    *   Hold weekly team stand-ups. Bi-weekly progress reports submitted to the college dean.

---

## Question 4: For a group of students doing a major project in a semester course, list the major risks a typical project will face. [5 Marks]
*   **Related Notes:** [2.Risk-Management.md](2.Risk-Management.md)

For a student team, risks differ slightly from corporate projects. The 6 major risks are:
1.  **Team Conflict / Lack of Cohesion (People Risk):** Students clashing over technology choices or unequal division of labor.
2.  **Poor Time Management (Estimation Risk):** Underestimating the time needed, resulting in cramming code in the final week before submission.
3.  **Technology Learning Curve (Technology Risk):** Selecting complex, unfamiliar technologies (e.g., machine learning, block-chain) and spending months learning them without writing core code.
4.  **Requirement Scope Creep (Requirements Risk):** The project guide or advisor continuously changing project specifications or adding new features close to the deadline.
5.  **Academic Workload Clashes (People Risk):** Team members becoming unavailable during mid-semester exams, laboratory tests, or placement drives.
6.  **Tool/Hardware Failures (Tools Risk):** Crucial physical parts (e.g., microcontrollers, sensors) burning out or laptops crashing without Git backups.

---

## Question 5: Classify the following situations into Project, Product, or Business Risk: [8 Marks]
*   **Related Notes:** [2.Risk-Management.md](2.Risk-Management.md)

1.  *Hardware that is essential for the project will not be delivered on schedule:* **Project Risk** (directly impacts the calendar schedule).
2.  *Experienced staff will leave the project before it is finished:* **Project Risk** (affects team staffing resource limits).
3.  *The underlying technology on which the system is built is superseded by new technology:* **Business Risk** (affects the long-term sales and competitive position of the organization).
4.  *A competitive product is marketed before the system is completed:* **Business Risk** (affects market capture and corporate viability).

---

## Quick-Map for Theory Questions:
*   **Explain the Risk Management Process with a neat diagram:** Map to [2.Risk-Management.md (Section 3)](2.Risk-Management.md#3-the-risk-management-process).
*   **Discuss Maslow’s Hierarchy of Needs:** Map to [3.Managing-People.md (Section 3)](3.Managing-People.md#3-motivating-people-maslows-hierarchy-of-needs).
*   **Identify the issues/challenges with software project management:** Map to [1.Introduction-to-Project-Management.md (Section 2)](1.Introduction-to-Project-Management.md#2-why-software-management-is-uniquely-challenging).
*   **Discuss the factors influencing Project Management:** Map to [1.Introduction-to-Project-Management.md (Section 3)](1.Introduction-to-Project-Management.md#3-factors-affecting-project-management-style).
*   **Discuss the factors that affect the group Communications:** Map to [4.Teamwork.md (Section 5)](4.Teamwork.md#5-group-communications).
*   **Describe any two cost estimation techniques (Algorithmic vs. Expert/Experience):** Map to [9.Estimation-Techniques.md (Section 2)](9.Estimation-Techniques.md#2-types-of-estimation-techniques).

