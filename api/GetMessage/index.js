module.exports = async function (context, req) {
  const date = "2026-12-23T21:45:30.130Z";
  let text = process.version + "  " + date;
  context.res = {
    body: {
      text: text
    },
  };
};

