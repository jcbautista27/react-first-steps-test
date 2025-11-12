

import { test, expect, describe } from 'vitest'
import { add, divide, multiply, subtract } from './math.helper'


describe("add", () => {

    test("should add two positives number", () => {
        //!1. Arrange
        const a = 1
        const b = 2

        //!2. Act
        const result = add(a, b)

        //!3. Assert
        expect(result).toBe(a + b)
    });
    test("should add two negatives number", () => {
        //!1. Arrange
        const a = -4
        const b = -2

        //!2. Act
        const result = add(a, b)

        //!3. Assert
        expect(result).toBe(a + b)
    })
})


describe('subtract', () => {
    test("should subtract two positive number", () => {
        //!1. Arrange
        const a = 8
        const b = 10

        //!2. Act
        const result = subtract(a, b)

        //!3. Assert
        expect(result).toBe(a - b)
    });
    test("should subtract two negative number", () => {
        //!1. Arrange
        const a = -15
        const b = -5

        //!2. Act
        const result = subtract(a, b)

        //!3. Assert
        expect(result).toBe(a - b)
    })
})

describe("mutiply", () => {
    test("should multiply two positive number", () => {
        //!1. Arrange
        const a = 10
        const b = 5

        //!2. Act
        const result = multiply(a,b)

        //!3. Assert
        expect(result).toBe(a * b)
    });
    test("should multiply zero number", () => {
        //!1. Arrange
        const a = 0
        const b = 150

        //!2. Act
        const result = multiply(a,b)

        //!3. Assert
        expect(result).toBe(a * b)
    })
})

describe("divide", () => {
    test("should divide two positive number", () => {
        //!1. Arrange
        const a = 10
        const b = 5

        //!2. Act
        const result = divide(a,b)

        //!3. Assert
        expect(result).toBe(a / b)
    });
    test("should divide zero number", () => {
        //!1. Arrange
        const a = 0
        const b = 150

        //!2. Act
        const result = divide(a,b)

        //!3. Assert
        expect(result).toBe(a / b)
    })
})