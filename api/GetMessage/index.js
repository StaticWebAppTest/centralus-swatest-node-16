module.exports = async function (context, req) {
  const date = "2026-12-24T16:57:43.086Z";
  let text = process.version + "  " + date;
  context.res = {
    body: {
      text: text
    },
  };
};

