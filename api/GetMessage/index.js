module.exports = async function (context, req) {
  const date = "2027-01-02T17:46:05.547Z";
  let text = process.version + "  " + date;
  context.res = {
    body: {
      text: text
    },
  };
};

