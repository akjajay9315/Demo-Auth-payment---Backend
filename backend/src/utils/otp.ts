// export const generateOtp = (): string =>
//   Math.floor(100000 + Math.random() * 900000).toString();

// export const otpExpiry = (minutes = 3): Date =>
//   new Date(Date.now() + minutes * 60 * 1000);


export const generateOtp = (): string => {
  return Math.floor(100000 + Math.random() * 900000).toString();
};

export const otpExpiry = (minutes: number): Date => {
  return new Date(Date.now() + minutes * 60 * 1000);
};
