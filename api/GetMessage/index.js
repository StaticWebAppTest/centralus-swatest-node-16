module.exports = async function (context, req) {
  const date = "2026-12-28T09:08:58.498Z";
  let text = process.version + "  " + date;
  context.res = {
    body: {
      text: text
    },
  };
};

