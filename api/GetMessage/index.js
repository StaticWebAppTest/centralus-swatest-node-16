module.exports = async function (context, req) {
  const date = "2027-01-02T04:25:26.508Z";
  let text = process.version + "  " + date;
  context.res = {
    body: {
      text: text
    },
  };
};

