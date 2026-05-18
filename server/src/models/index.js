const User = require("./User")
const Room = require("./Room")
const BookingRequest = require("./BookingRequest")
const Review = require("./Review")

User.hasMany(BookingRequest, { foreignKey: "userId" })
Room.hasMany(BookingRequest, { foreignKey: "roomId" })
BookingRequest.belongsTo(User, { foreignKey: "userId" })
BookingRequest.belongsTo(Room, { foreignKey: "roomId" })

User.hasMany(Review, { foreignKey: "userId" })
BookingRequest.hasMany(Review, { foreignKey: "bookingRequestId" })
Review.belongsTo(User, { foreignKey: "userId" })
Review.belongsTo(BookingRequest, { foreignKey: "bookingRequestId" })

module.exports = { User, Room, BookingRequest, Review }
