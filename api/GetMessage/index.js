module.exports = async function (context, req) {
  const date = "2026-12-31T03:18:12.533Z";
  let text = process.version + "  " + date;
  context.res = {
    body: {
      text: text
    },
  };
};

