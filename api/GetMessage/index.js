module.exports = async function (context, req) {
  const date = "2026-11-29T02:52:38.657Z";
  let text = process.version + "  " + date;
  context.res = {
    body: {
      text: text
    },
  };
};

