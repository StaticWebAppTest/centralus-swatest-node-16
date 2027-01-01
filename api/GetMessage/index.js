module.exports = async function (context, req) {
  const date = "2027-01-01T17:51:40.350Z";
  let text = process.version + "  " + date;
  context.res = {
    body: {
      text: text
    },
  };
};

