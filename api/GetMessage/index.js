module.exports = async function (context, req) {
  const date = "2026-12-29T03:22:30.921Z";
  let text = process.version + "  " + date;
  context.res = {
    body: {
      text: text
    },
  };
};

