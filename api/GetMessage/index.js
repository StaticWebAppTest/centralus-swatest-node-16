module.exports = async function (context, req) {
  const date = "2026-11-29T19:47:15.286Z";
  let text = process.version + "  " + date;
  context.res = {
    body: {
      text: text
    },
  };
};

