module.exports = async function (context, req) {
  const date = "2026-12-27T10:53:13.012Z";
  let text = process.version + "  " + date;
  context.res = {
    body: {
      text: text
    },
  };
};

