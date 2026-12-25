module.exports = async function (context, req) {
  const date = "2026-12-25T02:02:06.473Z";
  let text = process.version + "  " + date;
  context.res = {
    body: {
      text: text
    },
  };
};

