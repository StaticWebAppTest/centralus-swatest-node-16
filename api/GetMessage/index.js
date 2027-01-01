module.exports = async function (context, req) {
  const date = "2027-01-01T09:07:28.495Z";
  let text = process.version + "  " + date;
  context.res = {
    body: {
      text: text
    },
  };
};

