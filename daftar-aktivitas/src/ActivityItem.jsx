function ActivityItem(props) {

  return (

    <li>

      {props.activity}

      <button
        onClick={props.onDelete}
        style={{ marginLeft: "10px" }}
      >
        Hapus
      </button>

    </li>

  )
}

export default ActivityItem