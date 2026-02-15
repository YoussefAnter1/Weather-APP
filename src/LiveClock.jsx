import { useTranslation } from "react-i18next";
import { format } from "date-fns";
import { arSA, enUS } from "date-fns/locale";
// REACT
import { useEffect, useState } from "react";
function LiveClock() {
  const { i18n } = useTranslation();
  const [today, setToday] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setToday(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const locale = i18n.language === "ar" ? arSA : enUS;

  let formatted = format(today, "EEEE dd/MM/yyyy h:mm:ss a", { locale });

  if (i18n.language === "ar") {
    formatted = formatted.replace(/\d/g, (d) => "٠١٢٣٤٥٦٧٨٩"[d]);
  }

  return <>{formatted}</>;
}
export default LiveClock;
