# Software Testing, Verification, and Validation
*(Based on Ian Sommerville, "Software Engineering" - Chapter 8, Introduction & Section 8.1)*

**Software testing** is the process of executing a program using artificial test data to demonstrate that the system meets its requirements and to discover program defects before the software is put into operational use.

---

## 1. Fundamentals of Software Testing

### 1.1 The Two Primary Goals of Testing

```mermaid
graph TD
    Testing["Software Testing"] --> ValTesting["1. Validation Testing\n(Demonstrate system meets requirements)"]
    Testing --> DefTesting["2. Defect Testing\n(Expose incorrect behavior & bugs)"]

    style ValTesting fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style DefTesting fill:#ffebee,stroke:#c62828,stroke-width:2px
```

1.  **Validation Testing:** Demonstrates to developers and customers that the software meets its specified functional and non-functional requirements. Test cases reflect expected, normal system usage.
2.  **Defect Testing:** Deliberately uncovers input sequences where program behavior is incorrect, undesirable, or non-conforming to specification (e.g., system crashes, data corruption, unwanted component interactions).

---

### 1.2 Input-Output Model of Program Testing

```mermaid
graph LR
    subgraph Inputs ["Input Test Data (I)"]
        I_normal["Normal Inputs"]
        I_e["Defect Inputs (Ie)"]
    end

    Inputs --> System["Software System Under Test"]

    subgraph Outputs ["Output Test Results (O)"]
        O_normal["Expected Outputs"]
        O_e["Erroneous Outputs (Oe)"]
    end

    System --> Outputs

    style I_e fill:#ffebee,stroke:#c62828,stroke-width:2px
    style O_e fill:#ffebee,stroke:#c62828,stroke-width:2px
```

*   **Defect Testing Priority:** Focuses on isolating input subset $I_e$ that triggers erroneous output set $O_e$.
*   **Validation Testing Focus:** Tests using correct inputs outside $I_e$ to generate expected outputs.

> [!IMPORTANT]
> **Edsger Dijkstra's Fundamental Principle (1972):**
> *"Software testing can only show the presence of errors, not their absence."*
> No amount of testing can ever guarantee that a software system is 100% free of bugs.

---

## 2. Verification vs. Validation (V & V)

Verification and Validation are complementary static and dynamic checking processes designed to ensure a software system is **"fit for purpose."**

### 2.1 Barry Boehm's Distinction (1979)

```mermaid
graph TD
    VV["Software Verification & Validation"] --> Ver["Verification\n'Are we building the product right?'"]
    VV --> Val["Validation\n'Are we building the right product?'"]

    style Ver fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style Val fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

*   **Verification:** Checks whether the software conforms strictly to its stated functional and non-functional specifications (*Conformity to Specs*).
*   **Validation:** Checks whether the software meets customer expectations and real operational needs (*Meeting User Expectations*).

---

### 2.2 Three System "Fit for Purpose" Confidence Factors

1.  **Software Purpose:** Safety-critical software (e.g., flight control) requires significantly higher V&V confidence than rapid prototypes or demonstrator apps.
2.  **User Expectations:** Users tolerate minor flaws in low-cost software, but demand near-zero defect rates in mature, enterprise-grade products.
3.  **Marketing Environment:** Commercial release schedules, competitor pricing, and "time-to-market" pressures often dictate acceptable testing thresholds.

---

## 3. Static V&V (Inspections) vs. Dynamic V&V (Testing)

```mermaid
graph TD
    Artifacts["Requirements, Architecture, UML Models, Schemas, Code"] --> Inspections["Static V&V: Inspections & Reviews\n(No code execution)"]
    Code["Executable Program"] --> Testing["Dynamic V&V: Software Testing\n(Executes code with test data)"]

    style Inspections fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style Testing fill:#e0f7fa,stroke:#00838f,stroke-width:2px
```

### 3.1 Three Key Advantages of Inspections over Testing
1.  **Eliminates Error Masking:** In dynamic testing, an early error can mask or hide subsequent errors. Static inspections evaluate source text directly, allowing programmers to discover dozens of independent errors in a single review session.
2.  **No Test Harness Overhead:** Incomplete program modules can be inspected without writing specialized test stubs, harnesses, or mock drivers.
3.  **Evaluates Broader Code Quality Attributes:** Inspections evaluate non-functional attributes such as coding standard compliance, maintainability, portability, and algorithmic inefficiencies.

> [!NOTE]
> **Limitation of Inspections:**
> Inspections cannot discover defects arising from complex runtime component timing interactions, real-time race conditions, or performance bottlenecks.

---

## 4. The Abstract Software Testing Process

### 4.1 Key Testing Terminology
*   **Test Case:** Specification of test inputs, expected output (predicted result), and tested condition.
*   **Test Data:** The actual input data provided to the system during a test run.
*   **Test Results:** Output data produced by the system, compared against test case predictions.

---

### 4.2 The Testing Process Pipeline

![Model of the Software Testing Process](images/testing-process.png)

#### Equivalent UML Process Flow:

```mermaid
graph LR
    Design["Design Test Cases"] --> TestCases["Test Cases"]
    TestCases --> PrepData["Prepare Test Data"]
    PrepData --> TestData["Test Data"]
    TestData --> RunProg["Run Program with Test Data"]
    RunProg --> TestResults["Test Results"]
    TestResults --> CompRes["Compare Results to Test Cases"]
    CompRes --> TestReports["Test Reports"]

    style Design fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style RunProg fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style CompRes fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

1.  **Design Test Cases:** Define input specifications and expected results.
2.  **Prepare Test Data:** Generate test inputs corresponding to test case specifications.
3.  **Run Program with Test Data:** Execute system under test and collect actual test results.
4.  **Compare Results to Test Cases:** Evaluate actual vs. expected results to create Test Reports.

---

### 4.3 Automated vs. Manual Testing & Regression Testing
*   **Manual Testing:** A human tester manually inputs test data and compares output against expected results.
*   **Automated Testing:** Tests are encoded in code (e.g., JUnit) executed automatically. Essential for **Regression Testing**—re-running previous test suites whenever source code changes to ensure existing functionality remains uncorrupted.

---

## 5. The Three Stages of Commercial Software Testing

```mermaid
graph TD
    Stage1["1. Development Testing\n(Programmers test components during coding)"] --> Stage2["2. Release Testing\n(Independent QA team tests full build prior to release)"]
    Stage2 --> Stage3["3. User Testing\n(End-users test system in real environment / Acceptance Testing)"]

    style Stage1 fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style Stage2 fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style Stage3 fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

1.  **Development Testing:** Designers and programmers test components, interfaces, and integrated subsystems during development.
2.  **Release Testing:** An independent testing (QA) team tests a complete version of the software before public release to verify compliance with stakeholder requirements.
3.  **User Testing:** Customers or end-users evaluate the system in their target environment (**Acceptance Testing**) to decide whether to accept the delivered system.


<div class="page-break"></div>

# Development Testing: Unit, Component, and System Testing
*(Based on Ian Sommerville, "Software Engineering" - Chapter 8, Section 8.1)*

**Development testing** encompasses all software verification and validation activities conducted by the software development team (programmers and internal testers) to discover bugs, flaws, and unexpected behaviors prior to system release. It is fundamentally a **defect testing process** interleaved directly with **debugging**—the diagnostic process of locating, analyzing, and repairing discovered software defects.

---

## 1. Development Testing Overview and Organization

Development testing can be organized using programmer self-testing, **programmer/tester pairing** (where each programmer works alongside a dedicated tester to design test cases), or dedicated internal testing groups for safety-critical systems.

### 1.1 The Three Sequential Stages of Development Testing

```mermaid
graph TD
    DevTest["Development Testing Pipeline"] --> Stage1["1. Unit Testing\n(Tests individual methods, routines, or object classes in isolation)"]
    DevTest --> Stage2["2. Component Testing\n(Tests composite subsystems & component interface specifications)"]
    DevTest --> Stage3["3. System Testing\n(Tests fully integrated system, component interactions & emergent behaviors)"]

    style Stage1 fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style Stage2 fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style Stage3 fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

### 1.2 Comparison Matrix of Development Testing Stages

| Testing Stage | Primary Testing Target | Focus & Objectives | Primary Responsibility |
| :--- | :--- | :--- | :--- |
| **1. Unit Testing** | Individual methods, functions, or complete object classes. | Verifies single-unit functionality, state transitions, and attribute coverage in isolation. | Individual Developer / Programmer |
| **2. Component Testing** | Integrated composite components (clusters of objects). | Verifies component **interfaces** (parameter passing, shared memory, procedural, message passing). | Developer / Subsystem Team |
| **3. System Testing** | Integrated complete software system. | Verifies inter-component interactions, end-to-end use case threads, and **emergent system behaviors**. | Integrated Dev Team / Independent QA Team |

---

## 2. Unit Testing Deep-Dive

**Unit testing** is the process of testing the smallest testable parts of an application—typically individual methods or complete object classes.

### 2.1 Testing Object Classes
When testing an object class, test cases must be designed to provide 100% feature coverage across three distinct dimensions:
1.  **Testing Operations / Methods:** Invoking every operation and method associated with the class under different input conditions.
2.  **Testing Attributes:** Setting, modifying, and inspecting the values of all attributes encapsulated within the object.
3.  **Testing Object States:** Simulating event sequences that trigger state transitions, ensuring the object correctly transitions between all valid internal states.

#### Case Study: WeatherStation Object Testing
*   *Attribute Testing:* The `WeatherStation` class contains a single constant attribute `identifier` set upon installation. Test cases verify proper initialization.
*   *Method Testing:* Tests are defined for operations such as `reportWeather()`, `reportStatus()`, `powerSave()`, `remoteControl()`, `reconfigure()`, `restart()`, and `shutdown()`.
*   *Execution Prerequisites:* Certain methods require prerequisite execution sequences (e.g., executing `restart()` before invoking `shutdown()`).
*   *State Transition Testing:* Test cases force execution along valid state transition paths (e.g., `Shutdown` $\rightarrow$ `Running` $\rightarrow$ `Shutdown`, or `Running` $\rightarrow$ `Collecting` $\rightarrow$ `Summarizing` $\rightarrow$ `Transmitting` $\rightarrow$ `Running`).

```mermaid
stateDiagram-v2
    [*] --> Shutdown
    Shutdown --> Running : restart()
    Running --> Collecting : clock signal
    Collecting --> Summarizing : data collected
    Summarizing --> Transmitting : summary ready
    Transmitting --> Running : transmission complete
    Running --> Shutdown : shutdown()
```

> [!WARNING]
> **Exam Warning: Inheritance & Generalization Complexity in Unit Testing**
> Inheritance makes object class testing significantly more complex. You **cannot** test an inherited operation in a base superclass and assume it works correctly across all derived subclasses. 
> *Reason:* Inherited operations often rely on assumptions regarding other methods and attributes. If a subclass overrides these methods or alters attribute assumptions, the inherited operation can fail. Therefore, inherited operations **must be re-tested in every subclass context where they are inherited or used**.

---

### 2.2 Automated Unit Testing Frameworks (JUnit)
Automated unit testing frameworks like **JUnit** allow developers to write test suites that execute in seconds, providing instant GUI feedback.

#### The Three-Part Structure of an Automated Unit Test:

```mermaid
graph LR
    Setup["1. SETUP PHASE\n(Initialize inputs & expected output results)"] --> Call["2. CALL PHASE\n(Invoke target method / object under test)"]
    Call --> Assert["3. ASSERTION PHASE\n(Compare actual vs. expected results via assertions)"]

    style Setup fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style Call fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style Assert fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

1.  **Setup Phase:** Initializes the test environment, instantiating the target object, input test data, and expected outputs.
2.  **Call Phase:** Invokes the specific method or operation being tested.
3.  **Assertion Phase:** Evaluates an assertion statement (e.g., `assertEquals(expected, actual)`). If true, the test passes; if false, it records a failure.

---

### 2.3 Mock Objects in Unit Testing
When a unit under test depends on external systems (e.g., database connections, external hardware clocks, network services) that are slow or unconstructed:
*   **Definition:** **Mock objects** are lightweight simulated objects that implement the exact interface of external dependencies but return pre-configured test responses.
*   **Benefits:**
    *   *Speed:* Replaces slow disk/database operations with fast in-memory array lookups.
    *   *Exception Simulation:* Simulates rare or abnormal events (e.g., database connection timeouts or specific system clock times) that are difficult to trigger in production.

---

## 3. Strategies for Choosing Unit Test Cases

Effective unit test case design relies on two complementary goals:
1.  Demonstrating that the component functions correctly under normal expected usage.
2.  Exposing defects using abnormal, boundary, or unexpected inputs.

### 3.1 Equivalence Partitioning (Domain Testing)
Input data and output results are divided into **Equivalence Partitions (Domains)**—sets of values where the system processes every member in an identical manner.

```mermaid
graph LR
    subgraph AllInputs ["Input Domain (All Possible Inputs)"]
        InvalidLow["Invalid Partition\n(< 10000)"]
        ValidRange["Valid Partition\n(10000 to 99999)"]
        InvalidHigh["Invalid Partition\n(> 99999)"]
    end

    AllInputs --> System["Program Under Test"]

    subgraph AllOutputs ["Output Domain"]
        ErrOut["Exception Response"]
        ValidOut["Correct Output"]
    end

    System --> AllOutputs

    style ValidRange fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
    style InvalidLow fill:#ffebee,stroke:#c62828,stroke-width:2px
    style InvalidHigh fill:#ffebee,stroke:#c62828,stroke-width:2px
```

#### Boundary Value Analysis Rule:
*   Programmers routinely write correct logic for typical midpoint values, but frequently commit **off-by-one errors** at partition boundaries.
*   *Test Selection Rule:* Select test values at the **extreme boundaries (edges)** of each partition, plus one value near the **midpoint**.

#### Comprehensive Partition Example:
*   *Specification:* A program accepts 4 to 10 inputs, where each input is a 5-digit integer between 10,000 and 99,999.

| Input Variable | Partition Category | Equivalence Partition Range | Test Values Selected | Test Selection Rationale |
| :--- | :--- | :--- | :--- | :--- |
| **Input Value Range** | Invalid (Too Low) | $< 10,000$ | `9,999` | Boundary edge value |
| **Input Value Range** | **Valid Range** | $10,000 \text{ to } 99,999$ | `10,000`, `50,000`, `99,999` | Lower boundary, Midpoint, Upper boundary |
| **Input Value Range** | Invalid (Too High) | $> 99,999$ | `100,000` | Boundary edge value |
| **Number of Inputs** | Invalid (Too Few) | $< 4 \text{ inputs}$ | `3` | Boundary edge count |
| **Number of Inputs** | **Valid Count** | $4 \text{ to } 10 \text{ inputs}$ | `4`, `7`, `10` | Minimum count, Midpoint count, Maximum count |
| **Number of Inputs** | Invalid (Too Many) | $> 10 \text{ inputs}$ | `11` | Boundary edge count |

*   **Black-Box Testing:** Derives equivalence partitions strictly from requirements specifications without viewing code.
*   **White-Box Testing (Path Testing):** Analyzes internal source code paths to identify execution branches, loops, and exception-handling partitions.

---

### 3.2 Guideline-Based Testing Rules
Testing guidelines encapsulate historical engineering experience regarding common programmer errors:

1.  **Sequence / Array Testing Guidelines:**
    *   *Single-Element Sequences:* Test software with arrays containing only 1 element (exposes assumptions that sequences always contain multiple items).
    *   *Variable Sequence Sizes:* Test using sequences of varying lengths to prevent accidental correct outputs caused by fixed array assumptions.
    *   *Boundary Access:* Design tests that access the **first, middle, and last** elements of arrays.
2.  **General System Testing Guidelines (Whittaker):**
    *   Force all system error messages to be generated.
    *   Supply inputs that trigger input buffer overflows.
    *   Repeat the exact same input or input sequence multiple times sequentially.
    *   Force invalid outputs to be computed.
    *   Force computation results to be excessively large (arithmetic overflow) or small (underflow).

---

## 4. Component Testing and Interface Defects

**Component testing** integrates several individual units into composite components and tests the **interfaces** providing access to component functions.

```mermaid
graph TD
    TestCases["Component Interface Test Cases"] --> Composite

    subgraph Composite ["Composite Component / Subsystem"]
        CompA["Unit / Object A"] <--> CompB["Unit / Object B"]
        CompB <--> CompC["Unit / Object C"]
    end

    style Composite fill:#e0f7fa,stroke:#00838f,stroke-width:2px
```

### 4.1 The Four Types of Component Interfaces

1.  **Parameter Interfaces:** Data values or function references are passed directly between methods (e.g., standard object method calls).
2.  **Shared Memory Interfaces:** A common block of memory is shared between components; one subsystem writes data while others retrieve it (common in real-time embedded systems).
3.  **Procedural Interfaces:** A component encapsulates a set of procedures that external components can call (e.g., reusable class libraries).
4.  **Message Passing Interfaces:** Components request services by sending message packets asynchronously or synchronously to another component (e.g., client-server and distributed OO systems).

---

### 4.2 Three Classes of Interface Errors (Lutz 1993)

```mermaid
graph TD
    Err["Interface Error Classes"] --> Misuse["1. Interface Misuse\n(Calling component passes wrong parameter types, wrong order, or wrong count)"]
    Err --> Misunder["2. Interface Misunderstanding\n(Calling component makes invalid assumptions about called component behavior)"]
    Err --> Timing["3. Timing Errors\n(Producer & Consumer operate at different speeds over shared memory or messaging)"]

    style Misuse fill:#ffebee,stroke:#c62828,stroke-width:2px
    style Misunder fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style Timing fill:#e0f7fa,stroke:#00838f,stroke-width:2px
```

1.  **Interface Misuse:** A calling component makes an error in passing parameters to an interface (e.g., passing parameters of the wrong data type, in the wrong order, or omitting required parameters).
2.  **Interface Misunderstanding:** A calling component misunderstands the specification of the called component and makes false assumptions about its behavior (e.g., passing an unsorted array to a binary search component).
3.  **Timing Errors:** Occur in real-time or distributed systems with shared memory or message passing, where data producers and consumers run at different speeds, causing consumers to read stale or un-updated data.

---

### 4.3 Five Guidelines for Interface Testing
1.  **Extreme Parameter Testing:** Design tests where parameter values are set to the extreme ends of their valid ranges.
2.  **Null Pointer Testing:** Always test pointer and reference parameters using `null` values.
3.  **Deliberate Failure Stressing:** Design tests that deliberately cause a called component to fail, ensuring the caller handles exceptions correctly.
4.  **Message Stress Testing:** In message-passing systems, generate message volumes significantly higher than normal to expose timing and buffer capacity faults.
5.  **Activation Order Variation:** In shared-memory systems, vary the activation order of components to reveal implicit assumptions about data production and consumption ordering.

---

## 5. System Testing and Use-Case Thread Testing

**System testing** involves integrating all composite components into a complete application to verify component compatibility, inter-component interactions, and **emergent system behaviors**.

### 5.1 Planned vs. Unplanned Emergent Behaviors
*   *Planned Emergent Behavior:* Features that only exist when components are combined (e.g., combining an authentication component with a database update component to create an authorized data modification feature).
*   *Unplanned Emergent Behavior:* Undesirable side effects arising from component integration (e.g., memory leaks, system performance degradation, or security vulnerabilities).

---

### 5.2 Use-Case & Sequence Diagram-Based Testing
System testing uses UML Use Cases and Sequence Diagrams to trace execution threads across multiple integrated components.

#### WeatherStation Data Reporting Sequence Thread:

```mermaid
%%{init: { 'theme': 'base', 'themeVariables': { 'primaryColor': '#e0f7fa', 'primaryTextColor': '#004d40', 'primaryBorderColor': '#00838f', 'lineColor': '#651fff', 'lineTextColor': '#c2185b' } } }%%
sequenceDiagram
    autonumber
    actor WIS as Weather Information System
    participant Sat as SatComms
    participant WS as WeatherStation
    participant CL as Commslink
    participant WD as WeatherData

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

#### Execution Thread & Test Case Derivation:
1.  **Execution Path:** `SatComms:request` $\rightarrow$ `WeatherStation:reportWeather` $\rightarrow$ `Commslink:get(summary)` $\rightarrow$ `WeatherData:summarize`.
2.  **Test Case Design:**
    *   *Input Request Verification:* Test that issuing a data report request returns an immediate acknowledgment and triggers data extraction.
    *   *Data Summarization Test:* Supply raw instrument data to `WeatherData` and check that `WeatherStation` generates an accurately structured summary report.
    *   *Exception Handling Test:* Test execution paths when satellite links fail or raw data is corrupted.

---

### 5.3 Incremental Integration and Testing
Instead of integrating all components simultaneously ("Big Bang Integration"), system testing must be conducted **incrementally**:

```mermaid
graph LR
    Comp1["Component 1"] -->|Integrate & Test| Comp2["Component 2"]
    Comp2 -->|Integrate & Test| Comp3["Component 3"]
    Comp3 -->|Integrate & Test| CompleteSys["Full Integrated System"]

    style CompleteSys fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

*   **Process:** Integrate one component, run regression tests, integrate another component, and test again.
*   *Key Advantage:* If a test fails, the defect is almost certainly located within the newly integrated component or its immediate interfaces, making bug diagnosis immediate and straightforward.

---

### 5.4 System Testing Policies & Feature Combination Defects
Because exhaustive testing of every program path is impossible, organizations define **System Testing Policies**:

1.  **Menu Function Policy:** All system functions accessible through top-level menus must be tested individually.
2.  **Menu Combination Policy:** Combinations of functions accessed through the same menu must be tested together.
3.  **Input Function Policy:** All user input functions must be tested with both valid and invalid input data.

> [!IMPORTANT]
> **Whittaker's Feature Combination Rule:**
> Individual software features usually work correctly when tested in isolation. Major commercial software defects occur when **combinations of less commonly used features are executed together** (e.g., Whittaker's example of a word processor failing when footnotes are combined with a multi-column layout).


<div class="page-break"></div>

# Test-Driven Development, Release Testing, and User Testing
*(Based on Ian Sommerville, "Software Engineering" - Chapter 8, Sections 8.2, 8.3, 8.4)*

**Software testing** extends beyond developer component checks to encompass **Test-Driven Development (TDD)**, independent **Release Testing**, and real-world **User Acceptance Testing**.

---

## 1. Test-Driven Development (TDD)


Introduced as a central practice in **Extreme Programming (XP)**, **Test-Driven Development (TDD)** has become a mainstream development approach in both agile and plan-driven processes.

### 2.1 The 5-Step TDD Process Lifecycle

```mermaid
graph TD
    Step1["1. Identify New Functionality\n(Small increment implementable in a few code lines)"] --> Step2["2. Write Automated Test\n(Define test input & expected assertion)"]
    Step2 --> Step3["3. Run Test & Observe Failure\n(Confirms test adds value; fails because code is unwritten)"]
    Step3 --> Step4["4. Implement Functionality & Refactor\n(Write minimal code & improve structure)"]
    Step4 --> Step5["5. Re-Run All Tests & Pass\n(Verify new test passes and no regression bugs introduced)"]
    Step5 --> Step1

    style Step1 fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style Step3 fill:#ffebee,stroke:#c62828,stroke-width:2px
    style Step5 fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

1.  **Identify New Functionality:** Select a small, discrete increment of functionality (implementable in a few lines of code).
2.  **Write Automated Test:** Implement an automated test case (e.g., using JUnit) specifying inputs and expected assertion outputs.
3.  **Run Test & Observe Failure:** Execute the test suite. The new test **must fail** initially, proving that it tests new behavior and adds value to the test suite.
4.  **Implement Functionality & Refactor:** Write the minimal code required to pass the test, refactoring existing code to maintain high structural quality.
5.  **Re-Run All Tests & Pass:** Execute the complete test suite. Once all tests pass cleanly, proceed to the next functional increment.

---

### 2.2 Four Major Benefits of TDD

1.  **Near 100% Code Coverage:** Because tests are written before code, every implemented code block has at least one associated test case, ensuring early defect discovery.
2.  **Dramatically Reduced Regression Testing Costs:** An automated test suite grows incrementally alongside the application, allowing hundreds of regression tests to execute in seconds.
3.  **Simplified Debugging:** When a test fails, the location of the bug is immediately obvious—it lies within the newly written or modified code increment. Traditional automated debuggers are rarely needed (Martin 2007).
4.  **Living System Documentation:** The automated test cases act as executable documentation describing precise code behavior and interface expectations.

---

### 2.3 Limitations of TDD
*   *Legacy Systems & Large COTS Components:* Difficult to apply to large monolithic systems that cannot easily be decomposed into small, isolated unit increments.
*   *Multithreaded Systems:* Ineffective for multithreaded software because non-deterministic thread interleaving can cause tests to pass or fail unpredictably across different runs.
*   *System Testing Gap:* TDD verifies unit functionality but **does not replace system testing**, which is required to evaluate performance, reliability, and unplanned emergent behaviors.

---

## 2. Release Testing

**Release testing** is the process of testing a complete system release intended for deployment outside the development team.


### 3.1 Two Core Differences: Release Testing vs. Development System Testing

| Feature / Dimension | Development System Testing | Release Testing |
| :--- | :--- | :--- |
| **Responsible Team** | Internal System Developers / Programmers | **Independent Testing Team** (No dev team involvement) |
| **Primary Goal** | **Defect Testing:** Rooting out bugs, crashes, and internal errors. | **Validation Testing:** Convincing stakeholders that the system meets requirements and is fit for release. |
| **Testing Approach** | Structural White-Box & Dynamic Unit Integration | **Black-Box Functional Testing** derived strictly from specifications. |

---

### 3.2 Requirements-Based Testing
Requirements-based testing is a systematic validation testing approach where individual test cases are derived directly from written requirements specifications.

#### Case Study: Mentcare Drug Allergy Warning Requirements
*   *Requirement 1:* If a patient is allergic to a medication, prescribing it shall issue a warning message.
*   *Requirement 2:* If a prescriber ignores an allergy warning, they must provide a recorded reason explaining why it was overruled.

#### Derived Requirements Test Suite:
1.  **No-Allergy Baseline Test:** Prescribe medication for a patient with no recorded allergies; verify *no warning* is issued.
2.  **Single-Allergy Test:** Prescribe a medication to a patient with a recorded allergy to that drug; verify the *correct warning message* is displayed.
3.  **Multiple Separate Allergy Test:** Record allergies to 2 separate drugs; prescribe each drug independently and verify specific warnings.
4.  **Dual Simultaneous Allergy Test:** Prescribe 2 allergic drugs simultaneously; verify *two distinct warnings* are issued.
5.  **Warning Overrule Test:** Trigger an allergy warning and overrule it; verify the system *forces the user to enter explanatory justification text* before proceeding.

---

### 3.3 Scenario Testing (Kaner 2003)
Scenario testing evaluates system performance by running realistic narrative user stories that trigger multiple integrated system features simultaneously.

#### Mentcare Case Study: Nurse George Home Visit Scenario
*   *Narrative:* Nurse George logs into Mentcare, downloads daily patient visit schedules to his laptop, enters an encryption keyphrase, visits patient Jim at home, queries the drug database for insomnia side effects, updates Jim's record, re-encrypts data, returns to the clinic, uploads records, and generates an automated call list.
*   *Integrated Features Tested Simultaneously:*
    1. System Authentication & Authorization.
    2. Data Import/Export & Mobile Laptop Synchronization.
    3. Mobile Data Encryption / Decryption Security.
    4. Patient Medical Record Modification.
    5. Clinical Drug Side-Effect Database Lookups.
    6. Automated Follow-Up Appointment & Call Prompting.

---

### 3.4 Performance Testing and Stress Testing

```mermaid
graph TD
    Perf["Performance Testing"] --> OpProfile["Operational Profile Testing\n(Tests realistic workload distribution e.g. 90% Type A, 10% Type B)"]
    Perf --> Stress["Stress Testing\n(Tests system beyond design limits e.g. > 300 TPS)"]

    style OpProfile fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style Stress fill:#ffebee,stroke:#c62828,stroke-width:2px
```

*   **Operational Profile:** A suite of test cases structured to reflect the actual statistical mix of transactions in real-world usage (e.g., if 90% of production transactions are read requests and 10% are writes, the test suite replicates this exact ratio).
*   **Stress Testing:** Subjecting a system to extreme loads exceeding specified design limits (e.g., subjecting a system designed for 300 transactions/sec to 500 transactions/sec until failure).

#### Two Critical Objectives of Stress Testing:
1.  **Verifying Fail-Soft Behavior:** Ensures that extreme overloading causes graceful degradation of non-critical services rather than catastrophic system crashes or data corruption.
2.  **Exposing Network & Load Bottlenecks:** Uncovers severe performance degradation and communication lockups in distributed systems when network channels become saturated.

---

## 3. User Testing and Acceptance Testing


**User testing** involves real target users or customers testing a software system in their operational working environment. It is essential because developer testing environments are artificial and cannot replicate workplace disruptions, clinical interruptions, or human operational habits.

### 4.1 The Three Types of User Testing

```mermaid
graph TD
    UserTest["User Testing Types"] --> Alpha["1. Alpha Testing\n(Selected users work closely with devs on early builds)"]
    UserTest --> Beta["2. Beta Testing\n(Early release distributed to large external user group)"]
    UserTest --> Accept["3. Acceptance Testing\n(Customer formally tests custom software for contractual payment sign-off)"]

    style Alpha fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style Beta fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style Accept fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

1.  **Alpha Testing:** Users work directly alongside the development team to evaluate early software releases, providing feedback on operational practicality.
2.  **Beta Testing:** An early build is released to a large external population of users/early adopters operating across diverse hardware/software configurations to uncover environmental bugs and compatibility flaws.
3.  **Acceptance Testing:** A formal contractual testing process where a customer tests a custom system using real operational data to verify contractual compliance and authorize final deployment payment.

---

### 4.2 The Six Stages of the Acceptance Testing Process

![The Acceptance Testing Process](images/acceptance.png)

#### Equivalent UML Acceptance Testing Pipeline:

```mermaid
graph TD
    S1["1. Define Acceptance Criteria"] --> S2["2. Plan Acceptance Testing"]
    S2 --> S3["3. Derive Acceptance Tests"]
    S3 --> S4["4. Run Acceptance Tests"]
    S4 --> S5["5. Negotiate Test Results"]
    S5 --> S6{"6. Accept or Reject System?"}

    S6 -->|Accepted / Conditional| Deploy["Deploy System & Authorize Payment"]
    S6 -->|Rejected| Rework["Rework Code & Re-Test"]

    style S1 fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style S4 fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style S6 fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px
    style Deploy fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
    style Rework fill:#ffebee,stroke:#c62828,stroke-width:2px
```

1.  **Define Acceptance Criteria:** Contractual criteria agreed upon between customer and developer defining acceptable performance and functional standards.
2.  **Plan Acceptance Testing:** Establishes testing schedules, resource allocation, coverage requirements, and risk mitigation strategies.
3.  **Derive Acceptance Tests:** Designs functional and non-functional test cases covering all specified user requirements.
4.  **Run Acceptance Tests:** Executes test cases in the actual or simulated target operational environment.
5.  **Negotiate Test Results:** Customer and developer evaluate open defects, determining whether bugs block deployment or can be resolved via follow-up patches.
6.  **Accept or Reject System:** Formal contractual meeting resulting in full acceptance, **conditional acceptance**, or rejection requiring developer rework.

> [!NOTE]
> **Acceptance Testing in Agile (XP):**
> In Extreme Programming (XP), acceptance testing is continuous. An **embedded customer/user** is part of the agile team, writing user stories and defining automated acceptance tests that must pass before any story is declared complete.


<div class="page-break"></div>

# Software Evolution and Evolution Processes
*(Based on Ian Sommerville, "Software Engineering" - Chapter 9, Introduction & Section 9.1)*

**Software evolution** is the process of continuously modifying operational software systems throughout their lifetime to correct errors, adapt to changing hardware/software environments, and incorporate new business requirements.

---

## 1. Fundamentals of Software Evolution

### 1.1 Business Asset Value and Cost Ratios
Enterprise software represents a massive organizational investment designed for long lifespans (business systems often operate for 10 to 30+ years). 

> [!IMPORTANT]
> **Software Evolution Cost Statistics:**
> *   **60% to 90%** of total software life cycle costs are spent during the **evolution phase** after initial deployment (Lientz & Swanson 1980; Erlikh 2000).
> *   Approximately **75%** of all software development engineers are actively engaged in software evolution and maintenance rather than new system development (Jones 2006).

---

### 1.2 Brownfield Software Development (Hopkins & Jenkins 2008)
*   **Definition:** **Brownfield software development** refers to developing and managing software systems within an existing operational environment where the new system is directly dependent on other existing software systems ("systems of systems").
*   **Impact:** Modifying a single system requires assessing its impact across all interconnected external systems in the operational environment.

---

### 1.3 The Spiral Model of Development and Evolution

```mermaid
graph TD
    Spec["Specification"] --> Imp["Implementation"]
    Imp --> Val["Validation"]
    Val --> Op1["Operation: Release 1"]
    Op1 -->|Change Requests| Spec2["Specification Update"]
    Spec2 --> Imp2["Implementation"]
    Imp2 --> Val2["Validation"]
    Val2 --> Op2["Operation: Release 2"]
    Op2 -->|Change Requests| Spec3["Specification Update: Release 3..."]

    style Op1 fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style Op2 fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

Modern competitive pressures have reduced the time between spiral iterations from years to weeks, allowing continuous delivery of web applications and mobile apps.

---

### 1.4 Software Evolution vs. Software Maintenance
*   **Software Evolution:** A seamless, continuous development process managed by the same company/team throughout the software's operational life.
*   **Software Maintenance:** Occurs when evolution is handed over to a separate contractor or team, introducing discontinuities in documentation, domain knowledge, and program understanding.

---

### 1.5 The Four Stages of the Software Life Cycle (Rajlich & Bennett 2000)

```mermaid
graph LR
    Dev["1. Software Development\n(Initial creation & release)"] --> Evo["2. Software Evolution\n(Major architectural & functional changes)"]
    Evo --> Serv["3. Software Servicing\n(Structure degrades; only small tactical bug fixes)"]
    Serv --> Ret["4. Software Retirement\n(System phase-out & data migration)"]

    style Dev fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style Evo fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style Serv fill:#f3e5f5,stroke:#7b1fa2,stroke-width:2px
    style Ret fill:#ffebee,stroke:#c62828,stroke-width:2px
```

1.  **Software Development:** Initial software architecture design, implementation, and first deployment.
2.  **Software Evolution:** Major functional enhancements, structural architectural changes, and platform adaptations implemented in response to stakeholder demands.
3.  **Software Servicing:** As system structure degrades and changes become cost-ineffective, the system transitions to servicing. Only minor, tactical bug fixes and workarounds are implemented as the organization plans for system replacement.
4.  **Software Retirement:** The software is taken out of service, incurring data migration costs to transition records to a replacement system.

---

## 2. Software Evolution Processes

System evolution is driven by **Change Proposals** generated by bug reports, un-implemented original requirements, business environment shifts, and developer improvement ideas.

```mermaid
graph LR
    ChangeID["Change Identification Process"] -->|Change Proposals| SoftwareEvo["Software Evolution Process"]
    SoftwareEvo -->|New System Release| ChangeID
```

---

### 2.1 General Model of the Software Evolution Process

```mermaid
graph TD
    CR["Change Requests"] --> IA["Impact Analysis\n(Assess system impact & modification costs)"]
    IA --> RP["Release Planning\n(Decide changes for next release)"]
    
    subgraph ChangeImp ["Change Implementation"]
        FR["Fault Repair"]
        PA["Platform Adaptation"]
        SE["System Enhancement"]
    end

    RP --> ChangeImp
    ChangeImp --> SR["System Release"]
    SR --> CR

    style IA fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style RP fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style ChangeImp fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

1.  **Change Requests:** Stakeholders submit formal change proposals.
2.  **Impact Analysis:** Evaluates how proposed changes affect system components, dependencies, and cost budgets.
3.  **Release Planning:** Prioritizes and bundles accepted changes (*fault repairs, platform adaptations, system enhancements*) into an upcoming release schedule.
4.  **Change Implementation:** Source code is modified, refactored, and tested.
5.  **System Release:** The new version is deployed to customers, and the process repeats.

---

### 2.2 The Change Implementation Process & Program Understanding

```mermaid
graph LR
    PropChange["Proposed Changes"] --> ProgUnderstand["Program Understanding\n(Analyze code structure & change impact)"]
    ProgUnderstand --> ReqAnalysis["Requirements Analysis & Updating"]
    ReqAnalysis --> SoftDev["Software Development\n(Design, Code, Test)"]
    SoftDev --> ModSys["Deliver Modified System"]

    style ProgUnderstand fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style SoftDev fill:#e0f7fa,stroke:#00838f,stroke-width:2px
```

> [!IMPORTANT]
> **Program Understanding:**
> The critical first phase of change implementation. Engineers must analyze how the existing codebase is structured, how it delivers functionality, and how proposed modifications affect existing components to prevent introducing unexpected regression side-effects.

---

### 2.3 Emergency System Repair Process

Urgent emergency patches are triggered by critical system failures, severe security vulnerabilities, unexpected operating system/hardware updates, or emergency legal/business changes.

```mermaid
graph LR
    UrgentCR["Emergency Change Requests"] --> CodeAnalysis["Analyze Source Code\n(Identify quick fix)"]
    CodeAnalysis --> CodeModify["Modify Source Code\n(Bypasses requirements & design update)"]
    CodeModify --> DeployFix["Deliver Modified System"]

    style UrgentCR fill:#ffebee,stroke:#c62828,stroke-width:2px
    style CodeModify fill:#fff3e0,stroke:#e65100,stroke-width:2px
```

#### Dangers of Emergency Patching:
*   **Documentation-Code Inconsistency:** Bypassing requirements and design updates causes system documentation to become outdated and inaccurate.
*   **Accelerated Software Aging:** Quick, temporary code fixes degrade internal software architecture, making future maintenance exponentially more expensive.
*   *Best Practice:* Following emergency deployment, the patch code should be refactored and system documentation updated to realign representations.

---

## 3. Agile Methods in Software Evolution

Applying agile principles to software evolution allows seamless continuous delivery, but requires modifications during post-delivery maintenance.

### 3.1 Handover Discontinuities Between Teams

```mermaid
graph TD
    AgileDev["Agile Development Team\n(Minimal documentation, user stories, automated tests)"] -->|Handover Discontinuity| PlanEvo["Plan-Based Evolution Team\n(Expects detailed requirements & design docs)"]
    PlanDev["Plan-Based Development Team\n(Detailed spec docs, manual tests)"] -->|Handover Discontinuity| AgileEvo["Agile Evolution Team\n(Must write automated tests & refactor code from scratch)"]

    style AgileDev fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style PlanDev fill:#e0f7fa,stroke:#00838f,stroke-width:2px
```

1.  **Agile Development $\rightarrow$ Plan-Based Evolution:** The evolution team struggles due to the absence of formal requirements specifications and architectural UML documentation.
2.  **Plan-Based Development $\rightarrow$ Agile Evolution:** The evolution team must spend significant effort constructing automated unit/regression test suites and re-engineering legacy code before agile sprints can commence.

---

### 3.2 Three Modifications to Agile Methods During Maintenance
1.  **User Involvement Adaptation:** Direct embedded user participation becomes difficult when change requests originate from diverse multi-stakeholder groups.
2.  **Sprint Interruptions:** Short development cycles must accommodate emergency bug repairs outside planned sprint backlogs.
3.  **Extended Release Intervals:** Release intervals must often be lengthened beyond typical 2-week sprints to prevent disrupting customer business operations.


<div class="page-break"></div>

# Legacy Systems and System Management
*(Based on Ian Sommerville, "Software Engineering" - Chapter 9, Section 9.2)*

**Legacy systems** are older software systems that remain critical to business operations but rely on obsolete hardware, programming languages, compilers, or operating systems that are no longer used for new development.

---

## 1. The Sociotechnical Nature of Legacy Systems

Legacy systems are not just software applications; they are complex **sociotechnical systems** containing interdependent hardware, software, data, operational procedures, and organizational rules.

### 1.1 The Six Elements of a Legacy System

![The Elements of a Legacy System](images/legacy.png)

#### Equivalent Component Relationship Diagram:

```mermaid
graph TD
    Policies["1. Business Policies & Rules\n(Embedded constraints & legal rules)"] -->|Constrains| Processes["2. Business Processes\n(Operational workflows in enterprise)"]
    Processes -->|Uses| AppSoftware["3. Application Software\n(Programs providing business functions)"]
    AppSoftware -->|Processes| AppData["4. Application Data\n(Accumulated records & databases)"]
    AppSoftware -->|Runs on| SuppSoftware["5. Support Software\n(Obsolete OS, compilers, utilities)"]
    SuppSoftware -->|Runs on| Hardware["6. System Hardware\n(Mainframes & obsolete hardware)"]

    style AppSoftware fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style AppData fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style Hardware fill:#ffebee,stroke:#c62828,stroke-width:2px
```

1.  **System Hardware:** Mainframe computers or obsolete server hardware that is expensive to maintain and unsupported by original vendors.
2.  **Support Software:** Obsolete operating systems, compilers, database management systems, and utility libraries.
3.  **Application Software:** Core business programs developed at different times over decades, often lacking consistent architecture.
4.  **Application Data:** Massive volumes of accumulated business data spread across incompatible files and legacy databases (often inconsistent, duplicated, or corrupted).
5.  **Business Processes:** Operational enterprise workflows designed around the legacy system's capabilities and constraints.
6.  **Business Policies and Rules:** Business guidelines and regulatory constraints directly embedded within the application source code.

---

### 1.2 The Four-Layer Legacy System Architecture

```mermaid
graph TD
    L4["Layer 4: Business Processes"] --> L3["Layer 3: Application Software"]
    L3 --> L2["Layer 2: Platform & Infrastructure Software"]
    L2 --> L1["Layer 1: Hardware"]

    style L4 fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style L3 fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style L2 fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
    style L1 fill:#ffebee,stroke:#c62828,stroke-width:2px
```

*   **Layer Ripple Effects:** Modifying one layer introduces new capabilities or performance changes that force ripple-effect modifications up and down adjacent layers (e.g., upgrading database support software requires modifying application queries and business workflows).

---

## 2. Why Replacing Legacy Systems is High Cost & High Risk

Industry estimates indicate there are **over 200 billion lines of COBOL code** still operating in core financial and business infrastructure. Replacing these systems is fraught with immense risk.

> [!WARNING]
> **Case Study: The £10 Million ERP Replacement Failure**
> A major enterprise attempted to replace over 150 legacy systems with a single modern ERP suite. After spending over £10 million, the replacement project failed, delivering a system that worked less effectively than the legacy tools. Users reverted to the legacy systems, incurring massive manual processing overhead.

### 2.1 Four Major Replacement Risks
1.  **Missing or Outdated Specifications:** Original specifications are lost or un-updated, making it impossible to write complete requirements for a replacement system.
2.  **Intertwined Business Processes:** Enterprise business processes have evolved to work around legacy software bugs and capabilities; replacing the software disrupts organizational operations.
3.  **Embedded Undocumented Business Rules:** Critical business rules (e.g., insurance risk assessment rules) exist *only* inside the legacy code text and are un-documented elsewhere.
4.  **Inherent Software Project Risk:** New large-scale software development projects carry high probabilities of budget overruns, delivery delays, or complete failure.

---

### 2.2 Six Drivers of Legacy Maintenance Costs
1.  **Inconsistent Programming Styles:** Decades of changes by different programmers result in fragmented, hard-to-read code.
2.  **Obsolete Languages & Developer Shortages:** Written in obsolete languages (COBOL, FORTRAN); original developers are retiring, creating severe skill shortages.
3.  **Inadequate System Documentation:** Source code is often the sole surviving system documentation.
4.  **Structural Degradation ("Spaghetti Code"):** Years of ad-hoc patching destroy structural modularity.
5.  **Low-Level Hardware Optimizations:** Machine-specific space/speed tricks written for 1970s hardware confuse modern software engineers.
6.  **Data Errors & Duplication:** Inconsistent data formats spread across incompatible databases.

---

## 3. Legacy System Management Strategies

Organizations with limited maintenance budgets must systematically evaluate their legacy portfolio to select the optimal evolution strategy.

### 3.1 Four Strategic Options for Legacy Systems

```mermaid
graph TD
    Opt["Strategic Legacy Options"] --> Scrap["1. Scrap System Completely\n(When business processes no longer rely on the system)"]
    Opt --> Maintain["2. Leave Unchanged & Maintain\n(When system is stable with few change requests)"]
    Opt --> Reengineer["3. Re-engineer System\n(Refactor code & wrap interfaces to extend life)"]
    Opt --> Replace["4. Replace with New System / COTS\n(When hardware fails or affordable COTS exists)"]

    style Scrap fill:#ffebee,stroke:#c62828,stroke-width:2px
    style Maintain fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style Reengineer fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style Replace fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

---

### 3.2 Legacy System Assessment Matrix (Figure 9.9)

```mermaid
graph TD
    subgraph Assessment ["Legacy System Assessment Quadrants"]
        LowQ_LowBV["Low Technical Quality\nLow Business Value\n👉 Action: SCRAP SYSTEM"]
        LowQ_HighBV["Low Technical Quality\nHigh Business Value\n👉 Action: RE-ENGINEER OR REPLACE WITH COTS"]
        HighQ_LowBV["High Technical Quality\nLow Business Value\n👉 Action: CONTINUE REGULAR MAINTENANCE"]
        HighQ_HighBV["High Technical Quality\nHigh Business Value\n👉 Action: CONTINUE REGULAR MAINTENANCE"]
    end

    style LowQ_LowBV fill:#ffebee,stroke:#c62828,stroke-width:2px
    style LowQ_HighBV fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style HighQ_LowBV fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style HighQ_HighBV fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

1.  **Low Technical Quality, Low Business Value:** High maintenance costs with minimal business return. **Scrap immediately.**
2.  **Low Technical Quality, High Business Value:** Critical to business operations but expensive to maintain. **Re-engineer to improve quality or replace with COTS.**
3.  **High Technical Quality, Low Business Value:** Stable and inexpensive to maintain. **Continue normal maintenance; scrap if major expensive changes are requested.**
4.  **High Technical Quality, High Business Value:** Core business asset functioning smoothly. **Continue normal maintenance.**

---

## 4. Assessing Business Value and Environment Quality

### 4.1 Four Business Value Assessment Factors
1.  **System Usage:** Frequency and volume of user access (infrequent but critical seasonal use, like student registration, still represents high business value).
2.  **Business Processes Supported:** Degree to which the system enables efficient operational workflows.
3.  **System Dependability:** Impact of system failures on business operations and customer satisfaction.
4.  **System Outputs:** Strategic importance of reports and data produced by the system for enterprise decision-making.

---

### 4.2 Environment Quality Assessment Factors (Figure 9.10)

| Environment Factor | Critical Assessment Questions |
| :--- | :--- |
| **Supplier Stability** | Is the hardware/software vendor solvent and actively providing support? |
| **Failure Rate** | Does the hardware or support software suffer frequent crashes forcing system restarts? |
| **System Age** | How old is the hardware/software? Older platforms incur severe obsolescence penalties. |
| **Performance** | Is system throughput adequate or creating operational bottlenecks? |
| **Support & License Costs** | Are annual hardware maintenance contracts and support software licenses excessively high? |
| **Interoperability** | Can support software (compilers/OS) interface cleanly with modern target environments? |

---

### 4.3 Application Technical Quality Assessment Factors (Figure 9.11)
1.  **Volume of Change Requests:** A high volume of change requests indicates structural degradation and low technical quality.
2.  **Number of User Interfaces:** Inconsistent forms-based user interfaces increase operational user errors.
3.  **Data Volume & Inconsistency:** Accumulated data inconsistencies and multi-database duplication reduce application technical quality.


<div class="page-break"></div>

# Software Maintenance, Reengineering, and Refactoring
*(Based on Ian Sommerville, "Software Engineering" - Chapter 9, Section 9.3)*

**Software maintenance** is the general process of modifying a custom software system after it has been delivered and deployed to correct errors, adapt to new operating environments, or implement new business requirements.

---

## 1. Fundamentals of Software Maintenance

### 1.1 Lehman's Laws of Program Evolution Dynamics (Lehman & Belady - 1970s)
Lehman and Belady formulated five fundamental laws governing all large-scale evolving software systems:

1.  **Law of Continuing Change:** A software system must continually change and adapt to remain useful in an operational environment.
2.  **Law of Increasing Complexity:** As an evolving program changes, its structural modularity degrades ("spaghetti code"), requiring explicit refactoring effort to maintain understandability.
3.  **Law of Self Regulation:** Program evolution processes are self-regulating; system attribute metrics (e.g., release size) remain roughly constant over time.
4.  **Law of Conservation of Organizational Stability:** The average effective global activity rate (incremental change per release) remains constant regardless of resource allocation.
5.  **Law of Conservation of Familiarity:** Incremental functionality additions in each release must remain stable to preserve stakeholder familiarity.

---

### 1.2 The Three Types of Software Maintenance

```mermaid
pie title Maintenance Effort Distribution (Davidsen & Krogstie 2010)
    "Functionality Addition / Modification (58%)" : 58
    "Fault Repair / Corrective (24%)" : 24
    "Environmental Adaptation (19%)" : 19
```

| Maintenance Category | Industry Term | Primary Focus & Description | Cost Impact |
| :--- | :--- | :--- | :--- |
| **1. Fault Repair** | **Corrective Maintenance** | Fixes coding bugs, design flaws, and security vulnerabilities. | **24% of effort.** Coding bugs are cheap; requirement errors are expensive. |
| **2. Environmental Adaptation** | **Adaptive Maintenance** | Modifies software to adapt to new hardware, operating systems, or support software. | **19% of effort.** Triggered by external platform upgrades. |
| **3. Functionality Addition** | **Perfective Maintenance** | Implements new business requirements, user features, and system enhancements. | **58% of effort.** Consumes the majority of lifetime maintenance budgets. |

---

### 1.3 Four Reasons Maintenance is More Expensive than Initial Development
1.  **Program Understanding Overhead:** Maintenance teams must spend substantial time reading and analyzing existing code to understand design decisions before implementing changes.
2.  **Lack of Developer Maintainability Incentives:** Initial development teams are rarely contracted for maintenance, creating no incentive to write clean, maintainable code during initial build.
3.  **Maintenance Unpopularity:** Maintenance is frequently perceived as low-prestige work and delegated to junior software engineers lacking domain experience.
4.  **Structural Degradation Over Time:** Repeated patching without refactoring degrades software architecture, making subsequent modifications progressively harder.

---

## 2. Maintenance Prediction

**Maintenance prediction** uses metrics to evaluate future system change requests, maintainability degradation, and expected maintenance budgets.

```mermaid
graph TD
    Pred["Maintenance Prediction"] --> P1["1. Predicting System Changes\n(Analyzes environmental volatility & interface counts)"]
    Pred --> P2["2. Predicting Maintainability\n(Analyzes program complexity & process metrics)"]
    Pred --> P3["3. Predicting Maintenance Costs\n(Estimates effort via COCOMO 2)"]

    style P1 fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style P2 fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style P3 fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

### 2.1 Four Process Metrics for Predicting Maintainability
1.  **Corrective Maintenance Request Volume:** A rising rate of bug reports indicates new defects are being introduced faster than fixes are applied.
2.  **Impact Analysis Time:** Increasing time required to analyze change impacts indicates growing component coupling and declining maintainability.
3.  **Change Implementation Time:** Increasing time required to code and document changes signifies structural code degradation.
4.  **Outstanding Change Request Backlog:** A growing backlog of unfulfilled change requests signals declining maintenance capacity.

---

## 3. Software Reengineering

**Software reengineering** is the process of restructuring and reorganizing legacy source code and data structures to improve maintainability **without altering external functional behavior**.

### 3.1 Two Key Advantages over System Replacement
1.  **Reduced Risk:** Avoids the high risk of total failure, schedule delays, and specification loss inherent in new custom development.
2.  **Reduced Cost:** Significantly cheaper than total replacement (e.g., Ulrich 1990 case study: $50M replacement cost vs. $12M reengineering cost).

---

### 3.2 The Five Activities in the Reengineering Process

![The Reengineering Process](images/reengineering.png)

#### Equivalent UML Reengineering Process Pipeline:

```mermaid
graph LR
    OrigCode["Original Legacy Program"] --> CodeTrans["1. Source Code Translation\n(Automated syntax conversion)"]
    CodeTrans --> RevEng["2. Reverse Engineering\n(Extract docs & design models)"]
    RevEng --> StructImp["3. Program Structure Improvement\n(Restructure control flow)"]
    StructImp --> Modular["4. Program Modularization\n(Group routines & refactor arch)"]
    Modular --> DataReeng["5. Data Reengineering\n(Clean & convert database schemas)"]
    DataReeng --> ReengCode["Reengineered System"]

    style OrigCode fill:#ffebee,stroke:#c62828,stroke-width:2px
    style DataReeng fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style ReengCode fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

1.  **Source Code Translation:** Converting source code from an obsolete language (e.g., COBOL) to a modern language using automated translation tools.
2.  **Reverse Engineering:** Automatically analyzing source code to extract architectural documentation, dependencies, and design models.
3.  **Program Structure Improvement:** Restructuring control flow (e.g., un-nesting deep loops and replacing goto statements with structured conditionals).
4.  **Program Modularization:** Grouping related subroutines into coherent modules and eliminating redundant code blocks.
5.  **Data Reengineering:** Cleaning up duplicated/corrupted data records and updating database schemas to match restructured code.

> [!NOTE]
> **Legacy Wrapping (Adapter Services):**
> Instead of modifying internal legacy code, developers construct **Adapter Services** that encapsulate legacy interfaces and expose modern RESTful / Web API endpoints for new applications.

---

## 4. Software Refactoring

**Refactoring** is the continuous process of making structural code improvements during development and evolution to slow down code degradation.

### 4.1 Reengineering vs. Refactoring

| Feature / Dimension | Software Reengineering | Software Refactoring |
| :--- | :--- | :--- |
| **Timing & Trigger** | Post-hoc process performed after years of maintenance when costs skyrocket. | Continuous, incremental process performed during daily development and agile sprints. |
| **Tool Usage** | Automated translation and restructuring tools applied to legacy systems. | Editor transformations supported by IDEs (Eclipse) and verified by automated unit regression test suites. |
| **Primary Scope** | System-wide legacy code & database overhaul. | Localized code cleanup ("preventative maintenance"). |

---

### 4.2 Martin Fowler's Five "Code Bad Smells" (1999)

Fowler defined stereotypical code structures ("bad smells") that indicate refactoring is required:

```mermaid
graph TD
    Smell1["1. Duplicate Code\n👉 Fix: Extract Method"] --> BadSmells["Martin Fowler's 5 Code Bad Smells"]
    Smell2["2. Long Methods\n👉 Fix: Decompose into smaller routines"] --> BadSmells
    Smell3["3. Switch (Case) Statements\n👉 Fix: Replace with OO Polymorphism"] --> BadSmells
    Smell4["4. Data Clumping\n👉 Fix: Encapsulate into Data Objects"] --> BadSmells
    Smell5["5. Speculative Generality\n👉 Fix: Remove unneeded future-proofing code"] --> BadSmells

    style BadSmells fill:#ffebee,stroke:#c62828,stroke-width:2px
```

1.  **Duplicate Code:** Identical or similar code blocks repeated across multiple methods. *Refactoring Fix:* Extract duplicate code into a single reusable method (`Extract Method`).
2.  **Long Methods:** Methods that perform too many actions. *Refactoring Fix:* Decompose long methods into multiple shorter, focused methods.
3.  **Switch (Case) Statements:** Scattered conditional switch statements checking type values. *Refactoring Fix:* Replace switch statements with Object-Oriented **Polymorphism**.
4.  **Data Clumping:** Groups of data fields or method parameters that reoccur together across multiple classes. *Refactoring Fix:* Encapsulate the data clump into a single dedicated parameter object.
5.  **Speculative Generality:** Unused "future-proofing" hooks included for hypothetical future requirements. *Refactoring Fix:* Delete unused speculative code.

> [!NOTE]
> **Design Refactoring (Kerievsky 2004):**
> Extends code refactoring to structural design by replacing degraded, complex code constructs with formal **Gang of Four (GoF) Design Patterns**.


<div class="page-break"></div>

# Component-Based Software Engineering and Component Models

_(Based on Ian Sommerville, "Software Engineering" - Chapter 16, Introduction & Section 16.1)_

**Component-Based Software Engineering (CBSE)** is an approach to software development focused on defining, implementing, and integrating loosely coupled, independent reusable software components into large-scale software systems.

---

## 1. Origins and Fundamentals of CBSE

CBSE emerged in the late 1990s due to frustration that **Object-Oriented Development (OOD)** failed to achieve widespread software reuse. Object classes were too detailed, language-dependent, compile-time bound, and required access to source code.

### 1.1 Four Essentials of CBSE

1.  **Independent Components:** Software units completely specified by public interfaces, allowing implementation swapping without affecting other system parts.
2.  **Component Standards & Models:** Standard rules defining interface specifications and interaction mechanisms across different programming languages.
3.  **Middleware Integration Support:** Execution infrastructure managing low-level component communications, resource allocation, security, transactions, and concurrency.
4.  **Component-Oriented Development Process:** Development workflows designed to adapt system requirements to available commercial/reusable components.

---

### 1.2 The Evolution of Component Technologies

```mermaid
graph LR
    DistObj["Distributed Objects\n(CORBA 1997)"] --> EmbeddedComp["Embedded Components\n(Enterprise JavaBeans - EJB,\nMicrosoft COM / .NET, CORBA CCM)"]
    EmbeddedComp --> Services["Service-Oriented Engineering\n(Web Services & Microservices)"]

    style DistObj fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style EmbeddedComp fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style Services fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

---

## 2. Component Definitions and Characteristics

### 2.1 Formal Definitions of a Software Component

> [!NOTE]
> **Councill and Heineman (2001) - Standards-Based Definition:**
> _"A software element that conforms to a standard component model and can be independently deployed and composed without modification according to a composition standard."_

> [!NOTE]
> **Szyperski (2002) - Contract-Based Definition:**
> _"A software component is a unit of composition with contractually-specified interfaces and explicit context dependencies only. A software component can be deployed independently and is subject to composition by third parties."_

---

### 2.2 Five Essential Characteristics of Reusable Components (Figure 16.1)

```mermaid
graph TD
    Char["Essential Component Characteristics"] --> Comp["1. Composable\n(All interactions occur strictly through public interfaces)"]
    Char --> Deploy["2. Deployable\n(Self-contained binary operating on a component platform)"]
    Char --> Doc["3. Documented\n(Fully specified interface syntax and semantics)"]
    Char --> Indep["4. Independent\n(Operates without un-specified external dependencies)"]
    Char --> Std["5. Standardized\n(Conforms strictly to a standard component model)"]

    style Comp fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style Deploy fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style Indep fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

---

### 2.3 Key Differences: Software Components vs. Object Classes

| Dimension               | Object Classes                                       | Software Components                                                               |
| :---------------------- | :--------------------------------------------------- | :-------------------------------------------------------------------------------- |
| **Deployability**       | Source/compiled files bound at compile/link time.    | **Independently deployable binary units** executing on a component platform.      |
| **Language Dependency** | Language-specific (Java, C++).                       | **Language-independent** (interfaces defined via IDL, XML, or CIL).               |
| **State Exposure**      | Defines types; exposes internal state via instances. | Encapsulates state; accessed strictly through parameterized interface operations. |
| **Communication**       | Direct local method calls.                           | **Remote Procedure Calls (RPCs)** across distributed network boundaries.          |

---

## 3. Component Interfaces: "Provides" vs. "Requires"

All reusable components communicate through two distinct UML interface types:

```mermaid
graph LR
    ReqComp["External Required Component"] -->|Provides Socket| ReqInt["Requires Interface\n(Semicircle / Socket Icon)\nDefines needed external services"]
    ReqInt --- CompIcon["Software Component\n(Data Collector)"]
    CompIcon --- ProvInt["Provides Interface\n(Circle / Ball Icon)\nDefines offered API services"]
    ProvInt -->|Provides Ball| ClientComp["External Client Component"]

    style CompIcon fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style ProvInt fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
    style ReqInt fill:#fff3e0,stroke:#e65100,stroke-width:2px
```

1.  **The "Provides" Interface (Ball / Circle Icon):** Defines the component API—the set of services offered to external clients and calling components.
2.  **The "Requires" Interface (Socket / Semicircle Icon):** Specifies external services and interfaces that other system components must provide for the component to function correctly.

---

### 3.1 Case Study: Data Collector Component Model (Figure 16.3)

![Data Collector Component Model](images/data-collector.png)

---

## 4. Component Models and Middleware Infrastructure

A **Component Model** defines formal standards for component implementation, documentation, naming, composition, and deployment (e.g., Enterprise JavaBeans, Microsoft .NET, WSDL Web Services).

### 4.1 Basic Elements of a Component Model (Figure 16.4)

```mermaid
graph TD
    CM["Component Model Elements"] --> Inter["1. Interfaces\n(Defined using IDL, XML, Java, or CIL)"]
    CM --> Usage["2. Usage Information\n(Global URI/hierarchical naming, metadata access/reflection, customization)"]
    CM --> Deploy["3. Deployment & Use\n(Packaging binary bundles, evolution rules, documentation)"]

    style Inter fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style Usage fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style Deploy fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

---

### 4.2 Middleware Infrastructure Services (Figure 16.5)

To enable component execution, component model implementations provide container middleware offering two categories of shared services:

```mermaid
graph TD
    Middleware["Component Model Middleware Services"] --> PlatServ["Platform Services\n(Addressing, Interface Definition, Component Communications/RPC, Exception Management, Security)"]
    Middleware --> SuppServ["Support Services\n(Component Management, Concurrency, Transaction Management, Resource Allocation, Persistence)"]

    style PlatServ fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style SuppServ fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

1.  **Platform Services:** Fundamental infrastructure mechanisms enabling components to locate, communicate, and handle security/exceptions across distributed networks.
2.  **Support Services:** Shared application services provided by component execution **Containers** (e.g., managing database transactions, thread concurrency, and object persistence).

> [!NOTE]
> **Containers vs. Lightweight Frameworks (EJB vs. Spring):**
> Heavy Enterprise Containers (such as EJB) enforce complex middleware overhead. Modern Java development frequently utilizes lightweight object-oriented frameworks such as **Spring** (Wheeler & White 2013), which provide efficient dependency injection and transaction management without full container complexity.


<div class="page-break"></div>

# CBSE Processes: Development for Reuse and Development with Reuse
*(Based on Ian Sommerville, "Software Engineering" - Chapter 16, Section 16.2)*

**Component-Based Software Engineering (CBSE) processes** are specialized software development lifecycles that explicitly incorporate component reuse, component generalization, and third-party integration into software engineering workflows.

---

## 1. Overview of CBSE Processes (Kotonya 2003)

![CBSE Processes](images/cbse.png)

#### Equivalent Process Classification Diagram:

```mermaid
graph TD
    CBSEProc["CBSE Processes"] --> DevForReuse["1. Development for Reuse\n(Developing generic components for repository storage)"]
    CBSEProc --> DevWithReuse["2. Development with Reuse\n(Constructing new applications using existing components)"]

    subgraph SupportProc ["Supporting CBSE Processes"]
        Acq["Component Acquisition"]
        Mgmt["Component Management"]
        Cert["Component Certification"]
    end

    DevForReuse --> SupportProc
    DevWithReuse --> SupportProc

    style DevForReuse fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style DevWithReuse fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style SupportProc fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

### 1.1 Development for Reuse vs. Development with Reuse

| Process Dimension | Development FOR Reuse | Development WITH Reuse |
| :--- | :--- | :--- |
| **Primary Objective** | Produce high-quality, generic reusable components/services. | Build complete application systems by composing existing components. |
| **Source Code Access** | Full access to source code to refactor and generalize interfaces. | Often limited to binary components or remote API services (no source access). |
| **Domain Focus** | Focused on **Stable Domain Abstractions** (Business Objects). | Focused on matching stakeholder requirements to candidate components. |

---

### 1.2 Three Supporting CBSE Processes
1.  **Component Acquisition:** Sourcing reusable components from internal repositories or trusted external open-source libraries.
2.  **Component Management:** Cataloging, indexing, storing, and managing component versions within an organizational repository.
3.  **Component Certification:** Independent verification testing checking that candidate components strictly comply with specified quality standards.

---

## 2. CBSE for Reuse

**CBSE for reuse** is the process of generalizing internal application-specific components into reusable assets and storing them in a managed repository.

### 2.1 Stable Domain Abstractions (Business Objects)
To be reusable, a component must implement a **Stable Domain Abstraction**—a fundamental domain concept that changes slowly over time.
*   *Banking Domain Abstractions:* Accounts, Account Holders, Statements, Transactions.
*   *Healthcare Domain Abstractions:* Patients, Treatments, Prescriptions, Nurses.

---

### 2.2 Six Code Transformations to Make Components Reusable
1.  **Remove Application-Specific Methods:** Strip out unique rules peculiar to a single project.
2.  **Generalize Identifier Names:** Replace project-specific terminology with standard domain names.
3.  **Broaden Functional Coverage:** Add missing operations to cover all standard domain use-cases.
4.  **Standardize Exception Handling:** Make error definitions consistent across all interface methods.
5.  **Add Configuration Interfaces:** Provide parameters allowing users to customize deployment limits (e.g., maximum buffer size).
6.  **Bundle Required Dependencies:** Integrate required sub-components to increase standalone component independence.

> [!IMPORTANT]
> **Pragmatic Exception Handling Rules in Components:**
> *   *Technical Exceptions* (where recovery is required for component operation) must be handled **locally** within the component.
> *   *Business Function Exceptions* should be published in the component interface and **passed to the calling application** for resolution.

---

### 2.3 The Reusability vs. Understandability Trade-Off
Broadening component functionality increases its **reusability** across diverse applications. However, adding generic operations increases interface complexity, thereby reducing **component understandability** and making it harder for developers to evaluate suitability.

---

## 3. CBSE with Reuse

**CBSE with reuse** tailors software engineering workflows to compose pre-existing components into a target system.

### 3.1 The Four Sequential Activities of CBSE with Reuse (Figure 16.7)

```mermaid
graph TD
    S1["1. Outline System Requirements\n(Define flexible high-level requirements)"] --> S2["2. Modify Requirements\n(Adjust requirements based on discovered components)"]
    S2 --> S3["3. Architectural Design & Component Search\n(Establish architecture & identify candidate components)"]
    S3 --> S4["4. Compose Components to Create System\n(Integrate components & build Adaptors)"]

    style S1 fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style S2 fill:#ffebee,stroke:#c62828,stroke-width:2px
    style S3 fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style S4 fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

1.  **Outline System Requirements:** Stakeholders specify flexible requirements. Specific, inflexible requirements artificially exclude valid candidate components.
2.  **Modify Requirements according to Discovered Components:** Requirements are modified early based on features offered by available components, trading custom design for faster, cheaper delivery.
3.  **Architectural Design & Candidate Search:** Defines system distribution (Jacobsen et al. 1997) and selects compatible candidate components.
4.  **Compose Components to Create System:** Integrates components with middleware containers, constructing **Adaptor Components** to reconcile interface mismatches.

---

### 3.2 Component Identification Lifecycle (Figure 16.8)

```mermaid
graph LR
    Search["Component Search\n(Scan internal repos & GitHub)"] --> Select["Component Selection\n(Filter best functional coverage)"]
    Select --> Valid["Component Validation\n(Test behavior & environmental assumptions)"]

    style Search fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style Select fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style Valid fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

---

### 3.3 Component Validation Risks and Unnecessary Functionality

> [!CAUTION]
> **Case Study: The Ariane 5 Rocket Launcher Catastrophe (Figure 16.9)**
> Designers of the Ariane 5 space launcher reused the inertial navigation software from Ariane 4 without modification. However, Ariane 5 had faster engines, causing a 64-bit floating-point number to convert into a 16-bit signed integer. The resulting **numeric overflow** triggered an unhandled exception that shut down the navigation computer, destroying the rocket.
> 
> *Core Lesson:* Reused software embeds implicit assumptions about its original operating environment. Deploying components in new operational contexts without re-validating environment assumptions risks catastrophic system failure.


<div class="page-break"></div>

# Component Composition, Adaptors, and Formal Specifications
*(Based on Ian Sommerville, "Software Engineering" - Chapter 16, Section 16.3)*

**Component composition** is the process of integrating independent software components with each other using intermediate "glue code" to assemble complete software applications or composite components.

---

## 1. Fundamentals of Component Composition

### 1.1 Three Types of Component Composition (Figure 16.10)

![Types of Component Composition](images/16.10.png)

#### Equivalent Component Composition Flowchart:

graph TD
    CompTypes["Types of Component Composition"] --> Seq["1. Sequential Composition\n(Component A executes first; output passed to Component B by external caller)"]
    CompTypes --> Hier["2. Hierarchical Composition\n(Component A calls Component B directly to consume B's provided services)"]
    CompTypes --> Add["3. Additive Composition\n(Components A & B combined into a composite unit exposing merged interfaces)"]

    style Seq fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style Hier fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style Add fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

1.  **Sequential Composition:** Component A executes, and its returned output is passed as input to Component B by an external orchestrating application. Neither component calls the other directly.
2.  **Hierarchical Composition:** Component A directly calls Component B to consume its provided services. Component B's "provides" interface must match Component A's "requires" interface. (Not applicable to Web Services).
3.  **Additive Composition:** Two independent components are combined into a higher-level composite component. The composed component exposes the merged "provides" and "requires" interfaces of both sub-components.

---

## 2. Interface Incompatibilities and Adaptor Components

When composing independently developed components, interface mismatches frequently occur.

### 2.1 Three Types of Interface Incompatibility
1.  **Parameter Incompatibility:** Operation names match, but parameter data types, parameter order, or argument counts differ.
2.  **Operation Incompatibility:** Operation names in the "provides" and "requires" interfaces are entirely different.
3.  **Operation Incompleteness:** The "provides" interface of one component is a partial subset of another's "requires" interface (or vice versa).

---

### 2.2 Adaptor Components ("Glue Code")
An **Adaptor Component** acts as an intermediate proxy or wrapper that converts one interface specification into another compatible format, reconciling parameter, operation, and structural mismatches.

#### Case Study 1: Emergency Services Address & Map System (Figure 16.11)
*   `addressFinder` provides `location(phoneNumber)`, returning a full street address string.
*   `mapper` requires `displayMap(postCode, scale)`, expecting a postcode string and integer scale.

```mermaid
graph LR
    AF["addressFinder Component\n(location)"] -->|Full Address String| Adaptor["postCodeStripper Adaptor\n(Strips Postcode)"]
    Adaptor -->|Postcode & Scale| Map["mapper Component\n(displayMap)"]

    style AF fill:#fff3e0,stroke:#e65100,stroke-width:2px
    style Adaptor fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style Map fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

```java
// Sequential Composition Glue Code using Adaptor
address = addressFinder.location(phoneNumber);
postCode = postCodeStripper.getPostCode(address);
mapper.displayMap(postCode, 10000);
```

---

#### Case Study 2: WeatherStation Data Collector & Sensor Adaptor (Figure 16.12)

![Adaptor Linking Data Collector and Sensor](images/16.12.png)

*   `DataCollector` uses generic command strings (`sensorData("collect")`).

*   Physical hardware sensors provide specific operations (`start()`, `stop()`, `getdata()`).
*   *Adaptor Role:* The adaptor parses command text, invokes `sensor.getdata()`, and returns string results to `DataCollector`.

---

## 3. Formal Component Specification via OCL

Informal natural language component documentation is often ambiguous. To establish component trust, developers utilize **Design by Contract (Bertrand Meyer 1992/2003)** to formally specify component obligations.

### 3.1 Object Constraint Language (OCL) Specifications (Figure 16.14)
OCL (part of UML) uses **invariants**, **preconditions** (`pre:`), and **postconditions** (`post:`) to define formal semantic constraints. The `@pre` modifier references variable values prior to method execution.

#### OCL Specification for Photo Library Component (`addItem` & `delete`):

```ocl
context addItem
pre:
    PhotoLibrary.libSize() > 0
    PhotoLibrary.retrieve(pid) = null
post:
    libSize() = libSize()@pre + 1
    PhotoLibrary.retrieve(pid) = p
    PhotoLibrary.catEntry(pid) = photodesc

context delete
pre:
    PhotoLibrary.retrieve(pid) <> null
post:
    PhotoLibrary.retrieve(pid) = null
    PhotoLibrary.catEntry(pid) = PhotoLibrary.catEntry(pid)@pre
    PhotoLibrary.libSize() = libSize()@pre - 1
```

*   *Precondition Analysis:* `addItem` requires that the photo ID does not already exist in the library.
*   *Postcondition Analysis:* `delete` removes the photo and reduces library size by 1, but explicitly **preserves catalog metadata** (`PhotoLibrary.catEntry(pid) = PhotoLibrary.catEntry(pid)@pre`) for audit tracking.

---

## 4. Architectural Trade-Offs in Component Composition

Designing composite systems requires evaluating conflicts between functional requirements, development speed, and emergent non-functional properties (performance and dependability).

### 4.1 Separation of Concerns vs. All-in-One Composition (Figure 16.15)

```mermaid
graph TD
    subgraph CompA ["Composition (a): Separated Components (High Adaptability)"]
        DC1["Data Collection"] --> DM1["Data Management DB"]
        DM1 --> RG1["Report Generator"]
    end

    subgraph CompB ["Composition (b): Integrated All-in-One Component (High Performance)"]
        DC2["Data Collection"] --> IntegratedDB["Integrated DB with Built-in Reporting\n(e.g., MS Access)"]
    end

    style CompA fill:#e0f7fa,stroke:#00838f,stroke-width:2px
    style CompB fill:#e8f5e9,stroke:#1b5e20,stroke-width:2px
```

*   **Composition (a) - Separated Components:**
    *   *Advantage:* Strict **Separation of Concerns**. Highly flexible and adaptable; database or reporting engine can be upgraded independently.
    *   *Disadvantage:* Slower execution speed due to inter-component IPC/RPC communication overhead.
*   **Composition (b) - Integrated All-in-One Component:**
    *   *Advantage:* High execution performance (zero IPC overhead) and enforced built-in data integrity rules.
    *   *Disadvantage:* Inflexible; difficult to modify or swap individual reporting functions as business requirements evolve.
