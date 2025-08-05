import { JSX } from "react";
import { Box, Button, Stack, Typography } from "@mui/material";
import { Checkbox, TextInput } from "@/components";
import { useEffect, useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { MessageContext, IMessageContext } from "@/context/message-context";
import SigninIcon from "@/assets/images/signin-icon.png";
import { loggedIn } from "@/redux/slices/auth";
import { useDispatch } from "react-redux";
import { useLoginMutation } from "@/redux/services/auth";

const Login = (): JSX.Element => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [_login, { isLoading, isError }] = useLoginMutation();
  const [remember, setRemember] = useState<boolean>(false);
  const { showSnackbar } = useContext(MessageContext) as IMessageContext;
  const [email, setEmail] = useState<string>("");
  const [password, setPassword] = useState<string>("");

  const handleSubmit = (e: { preventDefault: () => void }) => {
    e.preventDefault();

    // If you use API then uncomment this below line and remove the dispatcher;
    // login({ email, password });

    // this is just for dummy purpose;
    dispatch(
      loggedIn({
        token: "xxx",
        user: {
          _id: "1",
          name: "John Doe",
          email: "johndoe@yopmail.com",
          userRole: "User",
          isActive: true,
          password: "John@123",
          profilePicURL: "https://i.imghippo.com/files/RSmTg1717848746.png"
        }
      })
    );
  };

  useEffect(() => {
    if (isError) {
      showSnackbar(
        `Invalid email or password!`,
        "Please enter correct login details",
        "error"
      );
    }
  }, [isError]);

  return (
    <Box
      sx={{
        height: "100%",
        width: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        alignItems: "center"
      }}
    >
      <Stack
        direction={"column"}
        justifyContent={"center"}
        alignItems={"center"}
        width="100%"
        flex={1}
      >
        <Box sx={{ width: { xs: "95%", sm: "70%" }, p: { xs: 2, md: 0 } }}>
          <form onSubmit={handleSubmit}>
            <Stack spacing={1}>
              <img src={SigninIcon} alt="" width={50} />
              <Box>
                <Typography
                  fontSize={{ md: "32px", xs: "22px" }}
                  fontWeight={600}
                >
                  SIGN IN
                </Typography>
              </Box>
            </Stack>
            <Box sx={{ my: 2 }}>
              <Stack spacing={2}>
                <Box>
                  <TextInput
                    label="Email"
                    type="email"
                    placeholder="hi@example.com"
                    color="success"
                    error={false}
                    helperText={""}
                    value={email}
                    handleChangeValue={(val: string) => setEmail(val)}
                  />
                </Box>
                <Box>
                  <TextInput
                    label="Password"
                    placeholder="*************"
                    color="success"
                    type={"password"}
                    error={false}
                    helperText={""}
                    value={password}
                    handleChangeValue={(val: string) => setPassword(val)}
                  />
                </Box>
                <Stack
                  direction={"row"}
                  alignItems={"center"}
                  justifyContent={"space-between"}
                  mt={3}
                >
                  <Checkbox
                    label="Remember Me"
                    color="primary"
                    checked={remember}
                    onChange={() => setRemember(!remember)}
                  />
                  <Typography
                    variant="subtitle2"
                    fontSize={14}
                    color="primary"
                    sx={{ cursor: "pointer", fontWeight: 500 }}
                    onClick={() => navigate("/forgot-password")}
                  >
                    Forgot Password
                  </Typography>
                </Stack>
              </Stack>
            </Box>
            <Button
              variant="contained"
              fullWidth
              sx={{
                mt: 2,
                py: 1.5,
                fontSize: "16px",
                fontWeight: 500
              }}
              disabled={email === "" || password === "" || isLoading}
              type="submit"
              color="primary"
            >
              {isLoading ? "Please Wait.." : "Login"}
            </Button>
          </form>
        </Box>
      </Stack>
    </Box>
  );
};

export default Login;
