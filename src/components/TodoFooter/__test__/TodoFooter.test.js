import { render, screen } from '@testing-library/react';
import TodoFooter from "../TodoFooter"
import { BrowserRouter } from "react-router-dom"

const MockTodoFooter = ({ numberOfIncompleteTasks }) => {
    return (
        <BrowserRouter>
          <TodoFooter
            numberOfIncompleteTasks={numberOfIncompleteTasks}
          />
        </BrowserRouter>
    )
}

describe("TodoFooter", () => {
  it('should render the correct amount of incomplete tasks', () => {
    render(
        <MockTodoFooter
          numberOfIncompleteTasks={5}
        />
    );
    const pElement = screen.getByText(/5 tasks left/i);
    expect(pElement).toBeInTheDocument();
  });

  it('should render "task" when the number of incomplete tasks is one', () => {
    render(
        <MockTodoFooter
          numberOfIncompleteTasks={1}
        />
    );
    const pElement = screen.getByText(/1 task left/i);
    expect(pElement).toBeInTheDocument();
  });
})
// some other assertions:
/*
- .toBeVisible() - checks if the element is visible to the user. This is useful for testing if an element is hidden or shown based on certain conditions. (opacity :0,display:none,visibility:hidden)
- .toContainHTML() - checks if the element contains the specified HTML content. This is useful for testing if a component renders the correct HTML structure. p tag, a tag, etc.
- .toHaveTextContent() - checks if the element has the specified text content. This is useful for testing if a component renders the correct text based on props or state.
- .not... - negates the assertion. This is useful for testing if an element does not have certain properties or content. For example, you can use .not.toBeInTheDocument() to check if an element is not rendered in the DOM.
- inside expect() we can get value/textContent etc and then use .toBe() to check that value.
- better to have 1 assertion per test, but we can have more if they are related to the same behaviour. For example, if we are testing that a component renders the correct text based on props, we can have multiple assertions to check different scenarios (e.g., when the number of incomplete tasks is 0, 1, or more than 1).
*/
