package com.example;

import org.junit.jupiter.api.Test;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertThrows;

class CalculatorTest {

    private final Calculator calculator = new Calculator();

    @Test
    void add_shouldReturnSum() {
        assertEquals(5, calculator.add(2, 3));
    }

    @Test
    void divide_shouldReturnQuotient() {
        assertEquals(4, calculator.divide(20, 5));
    }

    @Test
    void divide_byZero_shouldThrowException() {
        IllegalArgumentException ex = assertThrows(
                IllegalArgumentException.class,
                () -> calculator.divide(10, 0)
        );
        assertEquals("divisor must not be zero", ex.getMessage());
    }
}
