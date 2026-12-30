export default function asyncHandler(fn) {
  return (req, res) => fn(req, res).catch(error =>
    res.status(error.code === 11000 ? 409 : 400).json({
      error: error.code === 11000 ? 'Already taken. Choose another.' : error.message
    })
  )
}
