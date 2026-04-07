const messagesStore = {};

const getClient = () => {
  return {
    hset: (hash, key, value, cb) => {
      if (!messagesStore[hash]) messagesStore[hash] = {};
      messagesStore[hash][key] = value;
      cb && cb(null);
    },
    hgetall: (hash, cb) => {
      cb(null, messagesStore[hash] || {});
    },
  };
};

module.exports.getClient = getClient;