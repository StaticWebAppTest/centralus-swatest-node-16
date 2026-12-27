module.exports = async function (context, req) {
  const date = "2026-12-27T17:13:46.633Z";
  let text = process.version + "  " + date;
  context.res = {
    body: {
      text: text
    },
  };
};

