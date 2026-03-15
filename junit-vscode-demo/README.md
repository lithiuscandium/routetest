# JUnit VSCode Demo

A minimal Java + Maven + JUnit 5 project for trying unit tests in VSCode.

## Prerequisites

- JDK 21+
- Maven 3.9+
- VSCode extensions:
  - Extension Pack for Java
  - Test Runner for Java

## Run tests in terminal

```powershell
mvn test
```

## Run tests in VSCode

1. Open this folder in VSCode.
2. Wait for Java project import to finish.
3. Open `src/test/java/com/example/CalculatorTest.java`.
4. Click `Run Test` above each `@Test`, or use the Testing panel.

## Project structure

- `src/main/java/com/example/Calculator.java`
- `src/test/java/com/example/CalculatorTest.java`
- `pom.xml`
