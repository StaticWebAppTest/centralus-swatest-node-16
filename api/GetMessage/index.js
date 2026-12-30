module.exports = async function (context, req) {
  const date = "2026-12-30T16:44:20.189Z";
  let text = process.version + "  " + date;
  context.res = {
    body: {
      text: text
    },
  };
};

