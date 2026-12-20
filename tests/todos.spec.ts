import { test, expect } from "@playwright/test"

test("page opens", async ({ page }) => {
    await page.goto("https://demo.playwright.dev/todomvc")
    await expect(page.locator("header")).toHaveText("todos")
})

test("adds new todo", async ({ page }) => {
    await page.goto("https://demo.playwright.dev/todomvc")
    const todoTestTitle = "Test"
    const input = page.locator(".new-todo")

    await input.fill(todoTestTitle)
    await input.press("Enter")

    // check todo exists
    await expect(page.getByTestId("todo-title")).toHaveText(todoTestTitle)
})
