import { render, screen, within } from "@testing-library/react";
import App from "./App";
import { layKhach } from "./api/guestApi";

jest.mock("./api/guestApi", () => ({
  layKhach: jest.fn(),
}));
jest.mock("sweetalert2", () => ({ fire: jest.fn() }));
jest.mock("./page/QuanLyKhachMoi", () => () => null);

// These sections use Swiper's browser-only ES module entry points.
jest.mock("./components/Gallery/Gallery", () => () => null);
jest.mock("./components/Gallery/MemoriesGallery", () => () => null);
jest.mock("./components/Wishes/Wishes", () => () => null);

beforeEach(() => {
  window.matchMedia = jest.fn().mockReturnValue({ matches: true, addEventListener: jest.fn() });
  window.IntersectionObserver = class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  jest.spyOn(Date, "now").mockReturnValue(Date.parse("2026-12-27T07:00:00+07:00"));
});

afterEach(() => {
  window.history.replaceState({}, "", "/");
  jest.restoreAllMocks();
  layKhach.mockReset();
});

function expectWeddingParty(container, { area, side, hour, remaining, map }) {
  expect(within(container.querySelector("#hero")).getByText(area)).toBeInTheDocument();
  expect(container.querySelector(".families-container .family-title")).toHaveTextContent(
    `HỌ NHÀ ${side.toUpperCase()}`,
  );
  expect(container.querySelector("#wedding-info .event-time-badge")).toHaveTextContent(
    `VÀO LÚC ${hour} SÁNG`,
  );
  expect(container.querySelector("#timeline .v-timeline-item:last-child")).toHaveTextContent(
    `${hour} AM • 27.12.2026`,
  );
  expect(container.querySelector(".footer-map-button")).toHaveAttribute("href", expect.stringContaining(map));
  expect(container.querySelector(".footer-map-address strong")).toHaveTextContent(`Tư Gia Nhà ${side}`);
  const footerQuote = container.querySelector(".footer-scripture");
  if (side === "Gái") {
    expect(footerQuote).toHaveTextContent("Hạnh phúc là có nhau trong những ngày bình dị nhất.");
    expect(footerQuote).not.toHaveTextContent(/Thiên Chúa|MATTHÊU/);
  } else {
    expect(footerQuote).toHaveTextContent("Sự gì Thiên Chúa đã kết hợp,");
    expect(footerQuote).toHaveTextContent("MATTHÊU 19:6");
  }
  expect(container.querySelector("#hero .time-block:nth-child(2) .number")).toHaveTextContent(remaining);
  expect(container.querySelector("#countdown .time-card-2 .time-number")).toHaveTextContent(remaining);
}

const nhaTrai = {
  area: "Xã Vũ Quý, Tỉnh Hưng Yên",
  side: "Trai",
  hour: "08:00",
  remaining: "01",
  map: "20.420832,106.402754",
};

const nhaGai = {
  area: "Xã Quang Bình, Tỉnh Hưng Yên",
  side: "Gái",
  hour: "09:00",
  remaining: "02",
  map: "20.392352741369223,106.402550805051",
};

test.each([
  ["/", nhaTrai],
  ["/nhatrai", nhaTrai],
  ["/nhagai", nhaGai],
  ["/nhagai/", nhaGai],
])("renders the correct public invitation at %s", (path, party) => {
  window.history.replaceState({}, "", path);
  const { container } = render(<App />);
  expectWeddingParty(container, party);
  expect(layKhach).not.toHaveBeenCalled();
});

test("the explicit path decides the wedding party even with a different guest relationship", async () => {
  window.history.replaceState({}, "", "/nhagai?guest=123");
  layKhach.mockResolvedValue({ thanhCong: true, khach: { hoTen: "Khách mời", quanHe: "Bạn bè" } });

  const { container } = render(<App />);
  await screen.findByDisplayValue("Khách mời");

  expectWeddingParty(container, nhaGai);
});

test("older named links still use the guest's wedding party", async () => {
  window.history.replaceState({}, "", "/?guest=123");
  layKhach.mockResolvedValue({ thanhCong: true, khach: { hoTen: "Khách mời", quanHe: "Bạn cô dâu" } });

  const { container } = render(<App />);
  expect(container.querySelector(".event-time-badge")).not.toBeInTheDocument();
  await screen.findByText("Xã Quang Bình, Tỉnh Hưng Yên");

  expectWeddingParty(container, nhaGai);
});
