export const handler = async (event: any) => {
  return {
    statusCode: 301,
    headers: {
      Location: "https://google.com",
    },
    body: "",
  };
};
