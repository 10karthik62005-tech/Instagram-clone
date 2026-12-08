import React, { useEffect, useState } from 'react'

function Suggestions() {

  const [profile, setProfile] = useState(null);
  const [suggestions, setSuggestions] = useState([]);

  useEffect(() => {
    fetch("https://instagram-clone-bhl6.onrender.com/profile")
      .then(data => data.json())
      .then(data => setProfile(data))
      .catch(err => console.log(err))

    fetch("https://instagram-clone-bhl6.onrender.com/suggestion")
      .then(data => data.json())
      .then(data => setSuggestions(data))
      .catch(err => console.log(err))

  }, [])

  return (
    <div>
      <div className='suggestions w-75 m-8'>

        {profile ? (
          <div className='d-flex align-items-center gap-2'>
            <img className='dp rounded-circle'src={profile.profile_pic}alt="Profile pic"/>

            <h5>{profile.username}</h5>

            <small className='ms-auto'>Switch</small>
          </div>
        ) : (
          <p>Loading</p>
        )}

        <div className='d-flex justify-content-between mt-4'>
          <p>Suggested for you</p>
          <b className='ms-auto'>See All</b>
        </div>

        {suggestions.length > 0 ? (
          <div>
            {suggestions.map((suggestion) => (
              <div className='d-flex align-items-center gap-2 my-2'key={suggestion.id}>

                <img className='dp rounded-circle'src={suggestion.profile_pic}alt="Profile pic"/>
                <h5 className='mb-0'>{suggestion.username}</h5>
                <p className='ms-auto'style={{ color: '#0095f6' }}>Follow</p>

              </div>
            ))}
          </div>
        ) : (
          <div>Loading</div>
        )}

      </div>
    </div>
  )
}

export default Suggestions;