const ProfileCard = ({name, avatar, onClick}) => {
  return (
    <>
      <div className='flex flex-col items-center cursor-pointer transition-transform hover:scale-105' onClick={onClick}>
        <img
          src={avatar}
          alt='profile'
          className='w-24 h-24 md:w-32 md:h-32 rounded-lg shadow-lg'
        />
        <p className='mt-2 text-sm md:text-lg font-semibold'>{name}</p>
      </div>
    </>
  )
}

export default ProfileCard