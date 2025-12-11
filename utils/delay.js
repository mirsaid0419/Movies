const Delay = (ms) => {
  return new Promise((resolve) => setTimeout(resolve, ms*1000));
};

export default Delay;
