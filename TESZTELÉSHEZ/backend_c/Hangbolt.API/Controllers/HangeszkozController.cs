using Hangbolt.API.Services;
using Microsoft.AspNetCore.Mvc;

namespace Hangbolt.API.Controllers;

[ApiController]
public class HangeszkozController : ControllerBase
{
    private readonly IHangeszkozService _hangeszkozService;

    public HangeszkozController(IHangeszkozService hangeszkozService)
    {
        _hangeszkozService = hangeszkozService;
    }

    [HttpGet("api/hangeszkozok")]
    public IActionResult Get()
    {
        return Ok(_hangeszkozService.GetAll());
    }

    [HttpDelete("api/hangeszkozok/{id:int}")]
    public IActionResult Delete(int id)
    {
        return Ok(_hangeszkozService.Delete(id));
    }
}
