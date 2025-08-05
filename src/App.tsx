import { BrowserRouter } from "react-router-dom";
import { MessageContainer } from "@/context/message-context";
import { AppContainer, ScrollToTop, SnackbarMessage } from "@/components";
import { Provider } from "react-redux";
import store from "@/redux";

function App() {
  return (
    <Provider store={store}>
      <MessageContainer>
        <BrowserRouter>
          <ScrollToTop />
          <AppContainer />
        </BrowserRouter>
        <SnackbarMessage />
      </MessageContainer>
    </Provider>
  );
}

export default App;
