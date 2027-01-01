module.exports = async function (context, req) {
  const date = "2027-01-01T23:05:42.080Z";
  let text = process.version + "  " + date;
  context.res = {
    body: {
      text: text
    },
  };
};

