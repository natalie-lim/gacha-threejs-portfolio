import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import App from "./App";

jest.mock("./components_3D/prize", () => () => null);
jest.mock("./components_3D/gacha", () => () => null);
jest.mock("./components_3D/welcome", () => () => null);
jest.mock("./components_2D/GridOverlay", () => () => null);
jest.mock("./components_2D/About", () => () => null);
jest.mock("./components_2D/WorkPage", () => () => null);

test("opens the Projects page directly at /projects", () => {
  render(
    <MemoryRouter initialEntries={["/projects"]}>
      <App />
    </MemoryRouter>,
  );

  expect(screen.getByText("Projects")).toBeInTheDocument();
  expect(
    screen.getByRole("button", { name: /packing planner/i }),
  ).toBeInTheDocument();
});
