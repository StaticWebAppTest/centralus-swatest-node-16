module.exports = async function (context, req) {
  const date = "2026-12-12T04:55:25.809Z";
  let text = process.version + "  " + date;
  context.res = {
    body: {
      text: text
    },
  };
};

