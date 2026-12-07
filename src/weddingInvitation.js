export const weddingDate = "27.12.2026";

function createWeddingParty(details) {
  return {
    ...details,
    startsAt: Date.parse(`2026-12-27T${details.khaiTiec}:00+07:00`),
  };
}

const nhaTrai = createWeddingParty({
  laNhaGai: false,
  khuVuc: "Thôn 4, Xã Vũ Quý, Tỉnh Hưng Yên",
  donKhach: "08:00",
  khaiTiec: "09:00",
  tenDiaDiem: "Tư Gia Nhà Trai",
  diaChi: "Thôn 4, xã Vũ Quý, tỉnh Hưng Yên (Nhà thờ Đồng Quan)",
  mapUrl: "https://maps.google.com/?q=20.420832,106.402754",
  mapEmbed:
    "https://maps.google.com/maps?q=20.420832,106.402754&z=15&output=embed",
  timelineMap: "https://maps.app.goo.gl/p7adbek3JrYSdqJM9",
  tochuc: "Lễ Thành Hôn",
  cuhanhle: "12:00",
});

const nhaGai = createWeddingParty({
  laNhaGai: true,
  khuVuc: "Thôn Ngái Đông, Xã Kiến Xương, Tỉnh Hưng Yên",
  donKhach: "07:30",
  khaiTiec: "08:00",
  tenDiaDiem: "Tư Gia Nhà Gái",
  diaChi: "20°23'32.3\"N 106°24'18.6\"E",
  mapUrl: "https://www.google.com/maps?q=20.392352741369223,106.402550805051",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m17!1m12!1m3!1d3651.5475070417483!2d106.402550805051!3d20.392352741369223!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m2!1m1!2zMjDCsDIzJzMyLjMiTiAxMDbCsDI0JzE4LjYiRQ!5e1!3m2!1svi!2s!4v1793259524575!5m2!1svi!2s",
  tochuc: "Lễ Vu Quy",
  cuhanhle: "12:00",
});

export function getWeddingPartyByPath(pathname) {
  switch (pathname.replace(/\/+$/, "")) {
    case "/nhatrai":
      return nhaTrai;
    case "/nhagai":
      return nhaGai;
    default:
      return null;
  }
}

export function getWeddingPartyForGuest(relationship) {
  return String(relationship ?? "")
    .trim()
    .toLowerCase() === "bạn cô dâu"
    ? nhaGai
    : nhaTrai;
}
