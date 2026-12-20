module.exports = async function (context, req) {
  const date = "2026-12-20T07:27:50.097Z";
  let text = process.version + "  " + date;
  context.res = {
    body: {
      text: text
    },
  };
};

