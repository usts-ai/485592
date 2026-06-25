import "@testing-library/jest-dom";

class ResizeObserverMock {
  observe() {}
  unobserve() {}
  disconnect() {}
}

global.ResizeObserver = ResizeObserverMock;

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: jest.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn(),
  })),
});

Object.defineProperty(window, "scrollY", {
  writable: true,
  value: 0,
});

jest.mock("framer-motion", () => {
  const mockReact = require("react");
  const filterMotionProps = (props: Record<string, unknown>) => {
    const {
      initial,
      animate,
      exit,
      transition,
      whileHover,
      whileTap,
      whileInView,
      viewport,
      layoutId,
      ...rest
    } = props;
    return rest;
  };
  const createMotionComponent = (tag: string) =>
    mockReact.forwardRef(
      (props: Record<string, unknown>, ref: React.Ref<HTMLElement>) =>
        mockReact.createElement(
          tag,
          { ...filterMotionProps(props), ref },
          props.children
        )
    );
  const motion = new Proxy(
    {},
    {
      get: (_target, prop: string) => createMotionComponent(prop),
    }
  );
  return {
    motion,
    AnimatePresence: ({ children }: { children: React.ReactNode }) => children,
    useScroll: () => ({ scrollYProgress: { get: () => 0 } }),
    useTransform: () => 0,
    useInView: () => true,
  };
});

jest.mock("recharts", () => {
  const mockReact = require("react");
  return {
    ResponsiveContainer: ({ children }: { children: React.ReactNode }) =>
      mockReact.createElement("div", { "data-testid": "chart" }, children),
    AreaChart: ({ children }: { children: React.ReactNode }) =>
      mockReact.createElement("div", null, children),
    Area: () => null,
    XAxis: () => null,
    YAxis: () => null,
    CartesianGrid: () => null,
    Tooltip: () => null,
    PieChart: ({ children }: { children: React.ReactNode }) =>
      mockReact.createElement("div", null, children),
    Pie: () => null,
    Cell: () => null,
  };
});
