import "./App.css";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import LiveClock from "./LiveClock";
// REACT
import { useEffect } from "react";

// MATERIAL UI COMPONENTS
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import CloudIcon from "@mui/icons-material/Cloud";
import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";

// EXTERNAL LIBRARIES

import { useTranslation } from "react-i18next";

// Redux Import
import { useSelector, useDispatch } from "react-redux";
// import { changeResult } from "./weatherApiSlice";
import { featchWeather } from "./weatherApiSlice";

const theme = createTheme({
  typography: {
    fontFamily: ["IBM"],
  },
});

function App() {
  // Redux CODE
  const dispatch = useDispatch();

  const isLoading = useSelector((state) => {
    return state.weather.isLoading;
  });

  // const result = useSelector((state) => {
  //   console.log("the State Is", state);
  //   return state.result;
  // });

  const temp = useSelector((state) => {
    // console.log(state.weather.weather);
    return state.weather.weather;
  });
  const { t, i18n } = useTranslation();
  // const [temp, setTep] = useState({
  //   number: null,
  //   min: null,
  //   max: null,
  //   description: "",
  //   icon: null,
  // });
  // Event Handlers
  // const [local, setLocal] = useState("ar");

  function handleLanguageClick() {
    const newLang = i18n.language === "ar" ? "en" : "ar";
    i18n.changeLanguage(newLang);
  }

  // useEffect(() => {
  //   i18n.changeLanguage("ar");
  //   console.log("هلا");
  // }, []);

  useEffect(() => {
    // trying redux
    // dispatch(changeResult);
    dispatch(featchWeather());
    // featchWeather()
    // console.log("EFFECT RUN → Component Mounted");
    // const controller = new AbortController();
    // // Make a request for a user with a given ID

    // return () => {
    //   console.log("CLEANUP → Component will Unmount or StrictMode re-run");
    //   controller.abort();
    //   console.log("Component Unmounted");
    // };
  },[]);
  return (
    <>
      <div>
        <ThemeProvider theme={theme}>
          <Container maxWidth="sm">
            {/* Start Content Container */}
            <div
              className="card-animation"
              style={{
                minHeight: "100vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                flexDirection: "column",
                padding: "10px",
                boxSizing: "border-box",
              }}
            >
              {/*Start Card */}
              <div
                style={{
                  width: "100%",
                  maxWidth: "450px",
                  background: "rgba(28, 52, 91, 0.36)",
                  color: "white",
                  padding: "15px",
                  borderRadius: "15px",
                  boxShadow: "0px 11px 15px rgba(0,0,0,0.05)",
                  boxSizing: "border-box",
                }}
                dir={i18n.language === "ar" ? "rtl" : "ltr"}
              >
                {/* Start Content */}
                <div>
                  {/* Start City & Time */}
                  <div
                    style={{
                      display: "flex",
                      alignItems: "start",
                      justifyContent: "space-around",
                      flexWrap: "wrap",
                    }}
                    dir={i18n.language === "ar" ? "rtl" : "ltr"}
                  >
                    <Typography
                      style={{
                        fontWeight: "600",
                        fontSize: "clamp(1.5rem, 4vw, 2.5rem)",
                        margin: "0 10px",
                      }}
                      variant="h2"
                    >
                      {t("cairo")}
                    </Typography>
                    <Typography
                      variant="h5"
                      style={{
                        margin: "10px 0",
                        fontSize: "clamp(1rem, 3vw, 1.5rem)",
                      }}
                    >
                      <LiveClock />
                    </Typography>
                  </div>
                  {/* End City & Time */}
                  <hr />
                  {/* Start Container Of Degree + Cloud Icon */}
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-around",
                      alignItems: "center",
                      flexWrap: "wrap",
                      gap: "10px",
                    }}
                  >
                    {/* Start Degree & Description */}
                    <div style={{ textAlign: "center" }}>
                      {/* Start Temp */}
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "center",
                          alignItems: "center",
                          gap: "10px",
                        }}
                      >
                        {isLoading ? <CircularProgress /> : ""}
                        <Typography
                          variant="h1"
                          style={{
                            textAlign: "right",
                            fontSize: "clamp(2rem, 6vw, 4rem)",
                          }}
                        >
                          {temp.number}
                        </Typography>
                        <div>
                          <img
                            src={temp.icon}
                            style={{ width: "80px", height: "80px" }}
                          />
                        </div>
                      </div>
                      {/* End Temp */}
                      <Typography
                        variant="h6"
                        style={{ fontSize: "clamp(1rem, 3vw, 1.2rem)" }}
                      >
                        {t(temp.description)}
                      </Typography>
                      {/* Start Min & Max */}
                      <div
                        style={{
                          display: "flex",
                          justifyContent: "space-between",
                          alignItems: "center",
                          gap: "5px",
                          flexWrap: "wrap",
                        }}
                      >
                        <h5>
                          {t("min")} : {temp.min}
                        </h5>
                        <h5 style={{ margin: "0px 5px" }}>|</h5>
                        <h5>
                          {t("max")} : {temp.max}
                        </h5>
                      </div>
                      {/* End Min & Max */}
                    </div>
                    {/*End Degree & Description */}
                    {/* Start Image */}
                    <CloudIcon
                      style={{ fontSize: "clamp(100px, 25vw, 200px)" }}
                    />
                    {/* End Image */}
                  </div>
                  {/* End Container Of Degree + Cloud Icon */}
                </div>
                {/* End Content */}
              </div>
              {/* End Card */}
              {/* Start Translation Container */}
              <div
                style={{
                  width: "100%",
                  marginTop: "20px",
                  display: "flex",
                  justifyContent: "end",
                }}
                dir={i18n.language === "ar" ? "rtl" : "ltr"}
              >
                <Button
                  style={{ color: "white" }}
                  variant="text"
                  onClick={handleLanguageClick}
                >
                  {i18n.language === "ar" ? "انجليزي" : "ARABIC"}
                </Button>
              </div>
              {/* End Translation Container */}
            </div>
            {/* Start Content Container */}
          </Container>
        </ThemeProvider>
      </div>
    </>
  );
}

export default App;
