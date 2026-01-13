// Mock data for email subscriptions
let emailSubscribers = [];

// Mock function to subscribe email
export const subscribeEmail = async (email) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      // Check if email already exists
      if (emailSubscribers.find(sub => sub.email === email)) {
        reject(new Error('This email is already subscribed!'));
        return;
      }

      // Add new subscriber
      const newSubscriber = {
        id: Date.now().toString(),
        email,
        subscribedAt: new Date().toISOString()
      };
      
      emailSubscribers.push(newSubscriber);
      console.log('New subscriber added:', newSubscriber);
      console.log('Total subscribers:', emailSubscribers.length);
      
      resolve(newSubscriber);
    }, 800);
  });
};

// Mock function to get all subscribers (for testing)
export const getAllSubscribers = () => {
  return [...emailSubscribers];
};