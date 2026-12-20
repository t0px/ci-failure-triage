import { test, expect } from "@playwright/test"

test.beforeEach(async ({ page }) => {
    await page.goto("/todomvc")
})

test("has title", async ({ page }) => {
    await expect(page.getByRole("heading", { name: "todos" })).toBeVisible()
})

test.describe("todo actions", async () => {
    let todoTestTitle: string

    test.beforeEach(async ({ page }) => {
        todoTestTitle = "Test"
        const todoInput = page.getByPlaceholder("What needs to be done?")

        await todoInput.fill(todoTestTitle)
        await todoInput.press("Enter")
    })

    test("adds new todo", async ({ page }) => {
        // check todo exists & count is 1
        await expect(page.getByTestId("todo-title")).toHaveText(todoTestTitle)
        await expect(page.getByTestId("todo-count")).toHaveCount(1)
    })

    test("marks test as complete", async ({ page }) => {
        await page.getByRole("checkbox", { name: "Toggle Todo" }).check()
        await expect(
            page.getByTestId("todo-item").filter({ hasText: todoTestTitle }),
        ).toHaveClass("completed")
    })
})
