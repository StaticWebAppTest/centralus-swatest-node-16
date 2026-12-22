module.exports = async function (context, req) {
  const date = "2026-12-22T21:46:30.837Z";
  let text = process.version + "  " + date;
  context.res = {
    body: {
      text: text
    },
  };
};

