module.exports = async function (context, req) {
  const date = "2027-01-02T11:52:59.209Z";
  let text = process.version + "  " + date;
  context.res = {
    body: {
      text: text
    },
  };
};

