module.exports = async function (context, req) {
  const date = "2026-12-31T11:49:11.474Z";
  let text = process.version + "  " + date;
  context.res = {
    body: {
      text: text
    },
  };
};

