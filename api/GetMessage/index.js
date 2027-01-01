module.exports = async function (context, req) {
  const date = "2027-01-01T01:04:26.310Z";
  let text = process.version + "  " + date;
  context.res = {
    body: {
      text: text
    },
  };
};

