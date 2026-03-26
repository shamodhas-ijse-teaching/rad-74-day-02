// rafce

const User = (props: any) => {
  return (
    <div>
      <h1>Name: {props?.name}</h1>
      <h2>Age: {props?.age}</h2>
      <hr />
    </div>
  )
}

// if (props.name) ->props.name

export default User
